import React, { useEffect, useState, useMemo } from "react";
import { format, parseISO } from "date-fns";
import deepEqual from "fast-deep-equal";
import { Card, Form, Button } from "react-bootstrap";
import ImageUploader from "@/components/ImageUploader/ImageUploader";
import ComboInputGroup from "../comboInputGroup/ComboInputGroup";
import { useFormState } from "@/hooks/useFormState";
import { getFormConfig } from "@helper/GetFormConfig";
import { toast } from "react-toastify";
import SearchableSelect from "@common/SearchableSelect/SearchableSelect";
import SectionTitle from "../sectionTitle/SectionTitle";




export default function GenericForm({
  flag,
  defaultValues = {},
  onSave,
  onCancel,
  readOnly = false,
  buildPayload,
  children,
  hideDefaultButtons
}) {
  const singular = flag.endsWith("s") ? flag.slice(0, -1) : flag;
  const capital = singular[0].toUpperCase() + singular.slice(1);
  const recordId =
    defaultValues?.[`${singular}_id`] ??
    defaultValues?.painting_status_id ??
    defaultValues?.id;
  const isNew = !recordId;

  const isExhibition = flag === "exhibitions";

  const initial = useMemo(() => {
    const base = { ...defaultValues };
    const defaultProfileImage = new URL("@/assets/images/defaultProfileImage.jpg", import.meta.url).href;


    if (flag === "users" && isNew) {
      Object.assign(base, {
        role: defaultValues.role ?? "visitor",
        is_verified: true,
        is_blocked: false,
        failed_attempts: 0,
        profilePic_url: defaultProfileImage
        
      });
      console.log("Default profile image:", defaultProfileImage);
    }

    if (flag === "paintings" && isNew) {
      base.dimensions = "";
    }

    if (flag === "exhibitions") {
      if (base.start_date) {
        base.start_date = format(parseISO(base.start_date), "yyyy-MM-dd");
      }
      if (base.end_date) {
        base.end_date = format(parseISO(base.end_date), "yyyy-MM-dd");
      }
      base.museum_id = base.museum_id ?? defaultValues.museum_id ?? "";
    }
    return base;
  }, [flag, isNew, defaultValues]);

  const fields = useMemo(() => getFormConfig(flag, initial), [flag, initial]);

  const [dynOpts, setDynOpts] = useState({});
  useEffect(() => {
    fields.forEach((f) => {
      if (f.optionsFetcher) {
        f.optionsFetcher().then((list) => {
          const safe = Array.isArray(list) ? list.filter((i) => i != null) : [];
          const mapped = safe.map((item) => {
            if (typeof item === "string") return { value: item, label: item };
            if (item.museum_id && item.museum_name)

              return { value: item.museum_id, label: item.museum_name };
            return { value: item.value, label: item.label };
          });
          setDynOpts((prev) =>
            deepEqual(prev[f.name], mapped) ? prev : { ...prev, [f.name]: mapped }
          );
        });
      }
    });
  }, [fields]);

  const wrappedSave = async (payload) => {
    try {
      if (flag === "logistics") {
        payload.is_damaged = payload.is_damaged === "true" || payload.is_damaged === true;
        payload.in_exhibition = payload.in_exhibition === "true" || payload.in_exhibition === true;
      }
      await onSave(payload);
      if (flag === "exhibitions") {
        const isDraft = payload.is_published === false;
        toast.success(isDraft ? "Exhibition saved as draft!" : "Exhibition published!");
      } else {
        toast.success(isNew ? `${capital} created!` : `${capital} updated!`);
      }
      onCancel();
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
      if (err.response?.status === 400 || err.response?.status === 422) {
        const errors = err.response?.data?.errors;
      
        if (errors && typeof errors === "object") {
          Object.values(errors).forEach((message) => {
            toast.error(message); 
          });
        } else {
          const msg = err.response?.data?.message || "Validation failed";
          toast.error(msg);
        }
      } else {
        const msg =
          err.response?.data?.error ||
          err.response?.data?.message ||
          err.message ||
          "Save failed";
        toast.error(msg);
      }
    }
  };
  
  const {
    formData,
    isSubmitting,
    handleChange,
    handleFileChange,
    handleSubmit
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
    uploadField = "paintingPicFile";
    uploadUrl = "paintingPic_url";
  }
  else if (flag === "logistics") {
    uploadField = "damagedPic";
    uploadUrl = "damagedPic_url";
  }

  const [previewUrl, setPreviewUrl] = useState("");
  const onImageChange = (file, url) => {
    setPreviewUrl(url);
    handleFileChange(uploadField, file, url);
    handleChange({
      target: {
        name: uploadUrl,
        value: url || ""
      }
    });
  };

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
            {!isExhibition && (
              <div className="gf-col-left">
                <ImageUploader
                  imageUrl={previewUrl || formData[uploadUrl]}
                  onImageChange={onImageChange}
                  onImageDelete={() => {
                    setPreviewUrl("");
                    handleFileChange(uploadField, null, "");
                    handleChange({ target: { name: uploadUrl, value: "" } });
                  }}
                  readOnly={readOnly}
                  allowUrl={flag !== "logistics"}
                />
              </div>
            )}

            <div className={isExhibition ? "gf-col-full" : "gf-col-right"}>
              {rows.map((pair, rowIdx) => (
                <div className="gf-input-row" key={rowIdx}>
                  {pair.map((f) => {
                    const isBool =
                    f.type === "boolean" || (
                      flag === "users" &&
                      (f.name === "is_verified" || f.name === "is_blocked")
                    );
                    const museumLocked =
                      flag === "users" &&
                      f.name === "museum_id" &&
                      formData.role !== "curator";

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
                                    value: e.target.value === "true"
                                  }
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


                    if (f.type === "custom" && typeof f.render === "function") {
                      return (
                        <div className="gf-input-col" key={f.name}>
                          <Form.Group controlId={f.name}>
                            <Form.Label>{f.label}</Form.Label>
                            {readOnly ? (
                              <Form.Control readOnly disabled value={formData[f.name] ?? ""} />
                            ) : (
                              f.render({ formData, handleChange, name: f.name })
                            )}
                          </Form.Group>
                        </div>
                      );
                    }

                    if (f.type === "combo") {
                      const opts = dynOpts[f.name] || [];
                      return (
                        <div className="gf-input-col" key={f.name}>
                          <Form.Group controlId={f.name}>
                            {readOnly && <Form.Label>{f.label}</Form.Label>}
                            {readOnly ? (
                              <Form.Control
                                readOnly
                                disabled
                                value={opts.find((o) => o.value === formData[f.name])?.label || ""}
                              />
                            ) : (
                              <ComboInputGroup
                                name={f.name}
                                label={f.label}
                                value={formData[f.name] ?? ""}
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
                                value={opts.find((o) => o.value === formData[f.name])?.label || ""}
                              />
                            ) : (
                              <SearchableSelect className="searchable-select-wrap"
                                name={f.name}
                                label={f.label}
                                value={opts.find((o) => o.value === formData[f.name]) || null}
                                onChange={(selected) => {
                                  handleChange({
                                    target: {
                                      name: f.name,
                                      value: selected?.value ?? "",
                                    },
                                  });
                                }}
                                options={opts}
                                isDisabled={readOnly}
                                isClearable={!f.required}
                                placeholder={`Select ${f.label.toLowerCase()}`}
                                required={!!f.required}
                                hideLabel={true}
                              />
                            )}
                          </Form.Group>
                        </div>
                      );
                    }

                    return (
                      <div className="gf-input-col" key={f.name}>
                        <Form.Group controlId={f.name}>
                          <Form.Label>{f.label}</Form.Label>
                          <Form.Control
                            name={f.name}
                            type={f.type}
                            value={formData[f.name] ?? ""}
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

              {textareas.map((f) => (
                <Form.Group controlId={f.name} className="mb-4" key={f.name}>
                  <Form.Label>{f.label}</Form.Label>
                  <Form.Control
                    as="textarea"
                    name={f.name}
                    value={formData[f.name] ?? ""}
                    onChange={handleChange}
                    disabled={readOnly}
                    rows={4}
                  />
                </Form.Group>
              ))}

              <div>
                {typeof children === "function"
                  ? children({
                    formData,
                    handleChange,
                    handleSubmit,
                    handleSubmitRaw: (payload) => wrappedSave(payload),
                  })
                  : children}
              </div>

              {!hideDefaultButtons && (
                <div className="d-flex justify-content-end gap-2">
                  <Button
                    variant="secondary"
                    onClick={onCancel}
                    disabled={isSubmitting}
                  >
                    {readOnly ? "Close" : "Cancel"}
                  </Button>

                  {!readOnly && flag === "exhibitions" ? (
                    <>
                      {isNew && (
                        <Button
                          className="btn-draft"
                          onClick={(e) => {
                            e.preventDefault();
                            handleChange({ target: { name: "is_published", value: false } });
                            handleSubmit();
                          }}
                          disabled={isSubmitting}
                        >
                          Save as Draft
                        </Button>
                      )}
                      <Button
                        className="btn-brown"
                        onClick={(e) => {
                          e.preventDefault();
                          handleChange({ target: { name: "is_published", value: true } });
                          handleSubmit();
                        }}
                        disabled={isSubmitting}
                      >
                        Save and Publish
                      </Button>
                    </>
                  ) : (
                    !readOnly && (
                      <Button
                        type="submit"
                        className="btn-brown"
                        disabled={isSubmitting}
                      >
                        {isNew ? `Add ${capital}` : `Save ${capital}`}
                      </Button>
                    )
                  )}
                </div>
              )}
            </div>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
}
