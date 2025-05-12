import React, { useEffect, useState, useMemo } from "react";
import deepEqual from "fast-deep-equal";
import { Card, Form, Button } from "react-bootstrap";
import ImageUploader from "@/components/ImageUploader/ImageUploader";
import ComboInputGroup from "../comboInputGroup/ComboInputGroup";
import { useFormState } from "@/hooks/useFormState";
import { getFormConfig } from "@helper/GetFormConfig";
import { toast } from "react-toastify";
import Title from "../title/Title";
import SectionTitle from "../sectionTitle/SectionTitle";

export default function GenericForm({
  flag,
  defaultValues = {},
  onSave,
  onCancel,
  readOnly = false,
  buildPayload,
}) {
  const singular = flag.endsWith("s") ? flag.slice(0, -1) : flag;
  const capital = singular[0].toUpperCase() + singular.slice(1);
  const isNew = !defaultValues?.[`${singular}_id`];


  // 1) MEMOIZE your `initial` calculation
  const initial = useMemo(() => {
    // start with whatever the API gave us
    const base = { ...defaultValues };

    // only if adding a brand‐new user do we override those few fields:
    if (flag === "users" && isNew) {
      Object.assign(base, {
        role: defaultValues.role ?? "visitor",
        is_verified: true,
        is_blocked: false,
        failed_attempts: 0,
      });
    }

    // still keep your paint-dimensions logic
    if (flag === "paintings" && isNew) {
      base.dimensions = "";
    }

    return base;
  }, [
    flag,
    isNew,
    defaultValues,

  ]);


  const fields = useMemo(() => getFormConfig(flag, initial), [flag, initial]);


  // pull in dynamic options (e.g. museum list)
  const [dynOpts, setDynOpts] = useState({});
  useEffect(() => {
    fields.forEach((f) => {
      if (f.optionsFetcher) {
        f.optionsFetcher().then((list) => {
          // filter out any null/undefined items first
          const safeList = Array.isArray(list) ? list.filter(item => item != null) : [];
          const mapped = safeList.map(item => {
            if (typeof item === "string") {
              return { value: item, label: item };
            } else if (item.museum_id && item.museum_name) {
              return { value: item.museum_id, label: item.museum_name };
            } else {
              return { value: item.value, label: item.label };
            }
          });

          // only update if truly different
          setDynOpts(prev => {
            if (deepEqual(prev[f.name], mapped)) return prev;
            return { ...prev, [f.name]: mapped };
          });
        });
      }
    });
  }, [fields]);

  const wrappedSave = async (payload) => {
    try {
      await onSave(payload);
      toast.success(isNew ? `${capital} created!` : `${capital} updated!`);
      onCancel();


      // After saving, refresh options if new combo input was entered
      fields.forEach((f) => {
        if (f.type === "combo" && f.optionsFetcher) {
          const existingLabels = (dynOpts[f.name] || []).map((opt) => opt.label.toLowerCase());
          const raw = formData[f.name];
          const currentValue = (typeof raw === "string") ? raw.toLowerCase() : "";

          if (currentValue && !existingLabels.includes(currentValue)) {
            f.optionsFetcher().then((list) => {
              setDynOpts((prev) => ({
                ...prev,
                [f.name]: list.map((item) => ({
                  value: item,
                  label: item,
                })),
              }));
            });
          }
        }
      });

    } catch (err) {
      if (flag === "artists" && err.response?.data?.errors) {
        const firstKey = Object.keys(err.response.data.errors)[0];
        const errorMessage = err.response.data.errors[firstKey];
        toast.error(errorMessage);
      } else {
        toast.error(
          err.response?.data?.error ??
          err.response?.data?.message ??
          err.message ??
          "Save failed"
        );
      }
    }
  };

  const {
    formData,
    isSubmitting,
    handleChange,
    handleFileChange,
    handleSubmit,
  } = useFormState(initial, wrappedSave, { buildPayload });

  let uploadField = "";
  let uploadUrl = "";

  if (flag === "users") {
    uploadField = "profilePicFile";
    uploadUrl = "profilePic_url";
  } else if (flag === "museums") {
    uploadField = "museumPicFile";
    uploadUrl = "museumPic_url";
  } else if (flag === "artists") {
    uploadField = "artistPicFile";
    uploadUrl = "artistPic_url";
  } else if (flag === "paintings") {
    // our file input name vs. the URL field in formData
    uploadField = "paintingPicFile";
    uploadUrl = "paintingPic_url";
  }
  const [previewUrl, setPreviewUrl] = useState("");
  const onImageChange = (file, url) => {
    setPreviewUrl(url);
    handleFileChange(uploadField, file, url);

    if (file) {
      handleChange({ target: { name: uploadUrl, value: "" } }); // file inserted, clear URL
    } else if (url) {
      handleChange({ target: { name: uploadUrl, value: url } }); // URL pasted
    } else {
      // both cleared → send as empty
      handleChange({ target: { name: uploadUrl, value: "" } });
      handleFileChange(uploadField, null, null);
    }
  };

  // split fields into rows of two
  const nonFile = fields.filter((f) => f.type !== "file" && f.type !== "textarea");
  const textareas = fields.filter((f) => f.type === "textarea");
  const rows = [];
  for (let i = 0; i < nonFile.length; i += 2) {
    rows.push(nonFile.slice(i, i + 2));
  }

  return (
    <Card className="mb-4">
      <Card.Body>
        <SectionTitle className="mb-4 fw-bold">
          {isNew ? `Add ${capital}` : readOnly ? `${capital} Details` : `Edit ${capital}`}
        </SectionTitle>

        <Form onSubmit={handleSubmit}>
          <div className="gf-row">
            {/* LEFT side: image uploader */}
            <div className="gf-col-left">
              <ImageUploader
                imageUrl={previewUrl || formData[uploadUrl]}
                onImageChange={onImageChange}
                onImageDelete={() => {
                  setPreviewUrl("");
                  handleFileChange(uploadField, null, "");
                  handleChange({ target: { name: uploadUrl, value: "null" } }); // Mark for deletion
                }}
                readOnly={readOnly}
              />

            </div>

            {/* RIGHT side: form inputs */}
            <div className="gf-col-right">
              {rows.map((pair, rowIdx) => (
                <div className="gf-input-row" key={rowIdx}>
                  {pair.map((f) => {
                    const isBool =
                      flag === "users" &&
                      (f.name === "is_verified" || f.name === "is_blocked");
                    const museumLocked =
                      flag === "users" &&
                      f.name === "museum_id" &&
                      formData.role !== "curator";

                    // 1) boolean selects
                    if (isBool) {
                      return (
                        <div className="gf-input-col" key={f.name}>
                          <Form.Group controlId={f.name}>
                            <Form.Label>{f.label}</Form.Label>
                            <Form.Select
                              name={f.name}
                              value={formData[f.name] ? "true" : "false"}
                              onChange={(e) =>
                                handleChange({
                                  target: {
                                    name: f.name,
                                    value: e.target.value === "true",
                                  },
                                })
                              }
                              disabled={readOnly}
                            >
                              <option value="true">true</option>
                              <option value="false">false</option>
                            </Form.Select>
                          </Form.Group>
                        </div>
                      );
                    }

                    // 2) role dropdown
                    if (f.name === "role") {
                      return (
                        <div className="gf-input-col" key={f.name}>
                          <Form.Group controlId="role">
                            <Form.Label>{f.label}</Form.Label>
                            <Form.Select
                              name="role"
                              value={formData.role}
                              onChange={(e) => {
                                handleChange(e);
                                if (e.target.value !== "curator") {
                                  handleChange({ target: { name: "museum_id", value: "" } });
                                }
                              }}
                              disabled={readOnly}
                              required
                            >
                              {f.options.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </Form.Select>
                          </Form.Group>
                        </div>
                      );
                    }

                    // 3) curator‐only museum warning
                    if (museumLocked) {
                      return (
                        <div className="gf-input-col" key={f.name}>
                          <Form.Group controlId={f.name}>
                            <Form.Label>{f.label}</Form.Label>
                            <Form.Select name={f.name} disabled>
                              <option value="">
                                Museums can only be added to curators
                              </option>
                            </Form.Select>
                          </Form.Group>
                        </div>
                      );
                    }

                    // 4) custom (dimensions) field
                    if (f.type === "custom" && typeof f.render === "function") {
                      return (
                        <div className="gf-input-col" key={f.name}>
                          <Form.Group controlId={f.name}>
                            <Form.Label>{f.label}</Form.Label>
                            {readOnly ? (
                              <Form.Control
                                readOnly
                                disabled
                                value={formData[f.name] || ""}
                              />
                            ) : (
                              f.render({ formData, handleChange, name: f.name })
                            )}
                          </Form.Group>
                        </div>
                      );
                    }

                    // 5) combo fields (artist, style, etc.)
                    if (f.type === "combo") {
                      const opts = dynOpts[f.name] || [];
                      return (
                        <div className="gf-input-col" key={f.name}>
                          <Form.Group controlId={f.name}>
                            {/* always show the label */}
                            {readOnly && <Form.Label>{f.label}</Form.Label>}
                            {readOnly ? (
                              <Form.Control
                                readOnly
                                disabled
                                value={
                                  opts.find((o) => o.value === formData[f.name])?.label || ""
                                }
                              />
                            ) : (
                              <ComboInputGroup
                                name={f.name}
                                label={f.label}
                                value={formData[f.name] || ""}
                                onChange={handleChange}
                                options={opts}
                                disabled={readOnly}
                                required={!!f.required}
                                variant="brown"
                              />
                            )}
                          </Form.Group>
                        </div>
                      );
                    }

                    // 6) generic selects
                    if (f.type === "select") {
                      const opts = f.optionsFetcher
                        ? dynOpts[f.name] || []
                        : (f.options || []).map((o) =>
                          typeof o === "object" ? o : { value: o, label: o }
                        );
                      return (
                        <div className="gf-input-col" key={f.name}>
                          <Form.Group controlId={f.name}>
                            <Form.Label>{f.label}</Form.Label>
                            {readOnly ? (
                              <Form.Control
                                readOnly
                                disabled
                                value={opts.find((o) => o.value === formData[f.name])
                                  ?.label || ""}
                              />
                            ) : (
                              <Form.Select
                                name={f.name}
                                value={formData[f.name] || ""}
                                onChange={handleChange}
                                disabled={readOnly}
                                required={!!f.required}
                              >
                                <option value="">— select {f.label.toLowerCase()} —</option>
                                {opts.map((o) => (
                                  <option key={o.value} value={o.value}>
                                    {o.label}
                                  </option>
                                ))}
                              </Form.Select>
                            )}
                          </Form.Group>
                        </div>
                      );
                    }

                    // 7) fallback text/number inputs
                    return (
                      <div className="gf-input-col" key={f.name}>
                        <Form.Group controlId={f.name}>
                          <Form.Label>{f.label}</Form.Label>
                          <Form.Control
                            name={f.name}
                            type={f.type}
                            value={formData[f.name] || ""}
                            onChange={handleChange}
                            disabled={readOnly}
                            required={!!f.required}
                            placeholder={f.placeholder}
                          />
                        </Form.Group>
                      </div>
                    );
                  })}
                </div>
              ))}


              {/* textareas */}
              {textareas.map((f) => (
                <Form.Group controlId={f.name} className="mb-4" key={f.name}>
                  <Form.Label>{f.label}</Form.Label>
                  <Form.Control
                    as="textarea"
                    name={f.name}
                    value={formData[f.name] || ""}
                    onChange={handleChange}
                    disabled={readOnly}
                    rows={4}
                  />
                </Form.Group>
              ))}

              {/* action buttons */}
              <div className="d-flex justify-content-end gap-2">
                <Button variant="secondary" onClick={onCancel} disabled={isSubmitting}>
                  {readOnly ? "Close" : "Cancel"}
                </Button>
                {!readOnly && (
                  <Button type="submit" className="btn-brown" disabled={isSubmitting}>
                    {isNew ? `Add ${capital}` : `Save ${capital}`}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
}
