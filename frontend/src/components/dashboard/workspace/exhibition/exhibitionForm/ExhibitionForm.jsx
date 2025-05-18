import React, { useState, useEffect } from "react";
import {
  Row,
  Col,
  Form,
  Spinner,
  Alert,
  Button,
  OverlayTrigger,
  Tooltip
} from "react-bootstrap";
import { useSelector } from "react-redux";
import GenericForm from "@/components/common/GenericForm/GenericForm";
import { selectSelectedEntity } from "@features/ui/UISelectors";
import { getExhibitionById } from "@/api/ExhibitionApi";
import { exhibitionPayload } from "@/helper/BuildPayload";
import { normalizeUrl } from "@/utils/normalizeUrl";
import IconImage from "@/components/common/IconImage/IconImage";
import PaintingSelector from "./paintingSelector/PaintingSelector";
import styles from "./ExhibitionForm.module.css";

export default function ExhibitionForm({ onSave, onCancel, readOnly }) {
  const selected = useSelector(selectSelectedEntity) || {};
  const exhibitionId = selected.exhibition_id ?? null;

  const [attachedPaintings, setAttachedPaintings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;
    (async () => {
      setLoading(true);
      setError("");
      try {
        if (exhibitionId) {
          const { data: ex } = await getExhibitionById(exhibitionId);
          if (!isMounted) return;
          setAttachedPaintings(ex.paintings || []);
        } else {
          setAttachedPaintings([]);
        }
      } catch {
        if (isMounted) setError("Failed to load exhibition.");
      } finally {
        if (isMounted) setLoading(false);
      }
    })();
    return () => { isMounted = false; };
  }, [exhibitionId]);

  if (loading) return <Spinner animation="border" className="m-4" />;
  if (error) return <Alert variant="danger" className="m-4">{error}</Alert>;

  return (
    <GenericForm
      flag="exhibitions"
      defaultValues={{
        ...selected,
        painting_ids: attachedPaintings.map(p => p.painting_id),
        is_published: selected.is_published ?? false
      }}
      onSave={onSave}
      onCancel={onCancel}
      readOnly={readOnly}
      buildPayload={exhibitionPayload}
      hideDefaultButtons
    >
      {({ formData, handleChange, handleSubmitRaw }) => {
        const selIds = formData.painting_ids || [];

        const { attachedItems, availableItems } = PaintingSelector({
          exhibitionId,
          painting_ids: selIds,
          attachedPaintings,
          start_date: formData.start_date,
          end_date: formData.end_date
        });

        const fmt = d => new Date(d).toISOString().slice(0, 10).replace(/-/g, "/");

        return (
          <>
            {/* Attached Paintings */}
            <div className="mb-4">
              <Form.Label>Attached Paintings</Form.Label>
              <Row className="flex-nowrap overflow-auto gx-2">
                {attachedItems.map(item => {
                  const next = selIds.filter(id => id !== item.painting_id);
                  return (
                    <Col key={item.painting_id} xs={6} md={4} lg={3} className="flex-shrink-0">
                      <div className={styles.tileWrapper}>
                        <div
                          className={`ratio ratio-4x3 ${styles.ratioWrapper} ${item.isUnavailable ? styles.unavailable : ""}`}
                          onClick={() =>
                            !readOnly &&
                            handleChange({
                              target: { name: "painting_ids", value: next }
                            })
                          }
                        >
                          <img
                            src={normalizeUrl(item.paintingPic_url)}
                            alt={item.painting_title}
                            className={`w-100 h-100 object-fit-cover rounded ${styles.image}`}
                          />
                          {!readOnly && (
                            <div className={`${styles.overlay} text-danger`}>
                              <IconImage iconClass="trash-fill" />
                            </div>
                          )}
                        </div>
                      </div>
                    </Col>
                  );
                })}
              </Row>
              {attachedItems.length === 0 && (
                <div className="text-muted fst-italic">No paintings attached</div>
              )}
            </div>

            {/* Available Paintings */}
            {!readOnly && (
              <div className="mb-4">
                <Form.Label>Available Paintings</Form.Label>
                <Row className="flex-nowrap overflow-auto gx-2">
                  {availableItems.map(item => {
                    const isDisabled = item.isUnavailable;
                    const next = [...selIds, item.painting_id];

                    const tile = (
                      <div className={styles.tileWrapper}>
                        <div
                          className={`ratio ratio-4x3 ${styles.ratioWrapper} ${isDisabled ? styles.unavailable : ""}`}
                          onClick={() =>
                            !isDisabled &&
                            handleChange({
                              target: { name: "painting_ids", value: next }
                            })
                          }
                        >
                          <img
                            src={normalizeUrl(item.paintingPic_url)}
                            alt={item.painting_title}
                            className={`w-100 h-100 object-fit-cover rounded ${styles.image}`}
                          />
                          <div className={styles.overlay}>
                            {isDisabled ? (
                              <i className={`bi bi-slash-circle-fill ${styles.blockIcon}`} />
                            ) : (
                              <IconImage iconClass="plus-circle-fill text-success" />
                            )}
                          </div>
                        </div>
                      </div>
                    );

                    return (
                      <Col key={item.painting_id} xs={6} md={4} lg={3} className="flex-shrink-0">
                        {isDisabled ? (
                          <OverlayTrigger
                            placement="top"
                            trigger={["hover", "focus"]}
                            overlay={
                              <Tooltip id={`tooltip-${item.painting_id}`}>
                                {item.unavailable_ranges?.map((r, i) => (
                                  <div key={i}>
                                    <strong>Unavailable:</strong> {fmt(r.start)} – {fmt(r.end)}
                                    {r.name && (
                                      <div className="fst-italic text-light">({r.name})</div>
                                    )}
                                  </div>
                                ))}
                              </Tooltip>
                            }
                          >
                            {tile}
                          </OverlayTrigger>
                        ) : (
                          tile
                        )}
                      </Col>
                    );
                  })}
                </Row>
                {availableItems.length === 0 && (
                  <div className="text-muted fst-italic">No paintings available</div>
                )}
              </div>
            )}

            {/* Form Buttons */}
            <div className="d-flex justify-content-end gap-2">
              <Button variant="secondary" onClick={onCancel}>
                {readOnly ? "Close" : "Cancel"}
              </Button>
              {!readOnly && !formData.exhibition_id && (
                <Button
                  className="btn-draft"
                  onClick={() => handleSubmitRaw({ ...formData, is_published: false })}
                >
                  Save as Draft
                </Button>
              )}
              {!readOnly && (
                <Button
                  className="btn-brown"
                  onClick={() => handleSubmitRaw({ ...formData, is_published: true })}
                >
                  Save and Publish
                </Button>
              )}
            </div>
          </>
        );
      }}
    </GenericForm>
  );
}
