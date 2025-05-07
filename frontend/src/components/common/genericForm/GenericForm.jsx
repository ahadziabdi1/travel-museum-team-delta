// src/components/common/GenericForm/GenericForm.jsx
import React, { useEffect, useState } from "react";
import { Card, Form, Button } from "react-bootstrap";
import ImageUploader from "@/components/ImageUploader/ImageUploader";
import { useFormState } from "@/hooks/useFormState";
import { getFormConfig } from "@helper/GetFormConfig";
import { toast } from "react-toastify";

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

  // initialize defaults for new records
  const initial = isNew
    ? {
        ...defaultValues,
        role: flag === "users" ? (defaultValues.role || "visitor") : defaultValues.role,
        is_verified: true,
        is_blocked: false,
        failed_attempts: 0,
      }
    : { ...defaultValues };

  const fields = getFormConfig(flag, initial);

  // pull in dynamic options (e.g. museum list)
  const [dynOpts, setDynOpts] = useState({});
  useEffect(() => {
    fields.forEach((f) => {
      if (f.optionsFetcher) {
        f.optionsFetcher().then((list) => {
          setDynOpts((o) => ({
            ...o,
            [f.name]: list.map((item) => ({
              value: item.museum_id,
              label: item.museum_name,
            })),
          }));
        });
      }
    });
  }, [fields]);

  const wrappedSave = async (payload) => {
    try {
      await onSave(payload);
      toast.success(isNew ? `${capital} created!` : `${capital} updated!`);
      onCancel();
    } catch (err) {
      toast.error(
        err.response?.data?.error ??
        err.response?.data?.message ??
        err.message ??
        "Save failed"
      );
    }
  };

  const {
    formData,
    isSubmitting,
    handleChange,
    handleFileChange,
    handleSubmit,
  } = useFormState(initial, wrappedSave, { buildPayload });

  const uploadField = flag === "users" ? "profilePicFile" : "museumPicFile";
  const uploadUrl   = flag === "users" ? "profilePic_url"  : "museumPic_url";
  const [previewUrl, setPreviewUrl] = useState("");
  const onImageChange = (file, url) => {
    setPreviewUrl(url);
    handleFileChange(uploadField, file, url);
    // clear any pasted‐in URL when a file is chosen (or vice versa)
    handleChange({ target: { name: uploadUrl, value: file ? "" : "" } });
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
        <h5 className="mb-4 fw-bold">
          {isNew ? `Add ${capital}` : readOnly ? `${capital} Details` : `Edit ${capital}`}
        </h5>

        <Form onSubmit={handleSubmit}>
          <div className="gf-row">
            {/* LEFT side: image uploader */}
            <div className="gf-col-left">
              <ImageUploader
                imageUrl={previewUrl || formData[uploadUrl]}
                onImageChange={onImageChange}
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
                      f.name === "museum_id" &&
                      flag === "users" &&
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

                    // 2) role dropdown (clears museum_id when not curator)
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
                              <option key="museum-locked" value="">
                                Museums can only be added to curators
                              </option>
                            </Form.Select>
                          </Form.Group>
                        </div>
                      );
                    }

                    // 4) generic select (uses dynOpts for museums, f.options otherwise)
                    if (f.type === "select") {
                      const opts =
                        f.name === "museum_id" ? dynOpts.museum_id || [] : f.options || [];
                      return (
                        <div className="gf-input-col" key={f.name}>
                          <Form.Group controlId={f.name}>
                            <Form.Label>{f.label}</Form.Label>
                            <Form.Select
                              name={f.name}
                              value={formData[f.name] ?? ""}
                              onChange={handleChange}
                              disabled={readOnly}
                              required={!!f.required}
                            >
                              {opts.map((o) => (
                                <option key={o.value ?? o} value={o.value ?? o}>
                                  {o.label ?? o}
                                </option>
                              ))}
                            </Form.Select>
                          </Form.Group>
                        </div>
                      );
                    }

                    // 5) fallback to text/number inputs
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
