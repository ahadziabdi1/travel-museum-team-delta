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
import {
  getExhibitionById,
  getAvailablePaintings
} from "@/api/ExhibitionApi";
import { exhibitionPayload } from "@/helper/BuildPayload";
import { normalizeUrl } from "@/utils/normalizeUrl";
import IconImage from "@/components/common/IconImage/IconImage";
import styles from "./ExhibitionForm.module.css";

export default function ExhibitionForm({ onSave, onCancel, readOnly }) {
  const selected     = useSelector(selectSelectedEntity) || {};
  const exhibitionId = selected.exhibition_id ?? null;

  const [attachedPaintings, setAttachedPaintings] = useState([]);
  const [availablePaintings, setAvailablePaintings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState("");

  useEffect(() => {
    let isMounted = true;
    (async () => {
      setLoading(true);
      setError("");
      try {
        const { data: resAvail } = await getAvailablePaintings(exhibitionId);
        if (!isMounted) return;

        const combined = [
          ...(resAvail.available || []),
          ...(resAvail.unavailable || []).map((p) => ({
            ...p,
            isUnavailable: true
          }))
        ];
        const unique = Array.from(
          new Map(combined.map((p) => [p.painting_id, p])).values()
        );
        setAvailablePaintings(unique);

        if (exhibitionId) {
          const { data: ex } = await getExhibitionById(exhibitionId);
          if (!isMounted) return;
          setAttachedPaintings(ex.paintings || []);
        } else {
          setAttachedPaintings([]);
        }
      } catch {
        if (!isMounted) return;
        setError("Failed to load paintings");
      } finally {
        if (isMounted) setLoading(false);
      }
    })();
    return () => { isMounted = false; };
  }, [exhibitionId]);

  if (loading) return <Spinner animation="border" className="m-4" />;
  if (error)   return <Alert variant="danger" className="m-4">{error}</Alert>;

  return (
    <GenericForm
      flag="exhibitions"
      defaultValues={{
        ...selected,
        painting_ids: attachedPaintings.map((p) => p.painting_id),
        is_published: selected.is_published ?? false
      }}
      onSave={onSave}
      onCancel={onCancel}
      readOnly={readOnly}
      buildPayload={exhibitionPayload}
      hideDefaultButtons
    >
      {({ formData, handleChange, handleSubmitRaw }) => {
        const selIds        = formData.painting_ids || [];
        const all           = [...attachedPaintings, ...availablePaintings];
        const attachedItems = all.filter((p) =>
          selIds.includes(p.painting_id)
        );
        const availableItems = all.filter(
          (p) => !selIds.includes(p.painting_id)
        );

        const fmt = (d) =>
          new Date(d).toISOString().slice(0, 10).replace(/-/g, "/");

        return (
          <>
            {/* Attached Paintings */}
            <div className="mb-4">
              <Form.Label>Attached Paintings</Form.Label>
              <Row className="flex-nowrap overflow-auto">
                {attachedItems.map((item) => {
                  const next = selIds.filter((id) => id !== item.id);
                  return (
                    <Col
                      key={item.id}
                      xs={6} md={4} lg={3}
                      className="flex-shrink-0 px-2"
                    >
                      <div
                        className={`${styles.ratioWrapper} ratio ratio-4x3 position-relative rounded overflow-hidden`}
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
                          className={`w-100 h-100 object-fit-cover rounded ${!readOnly ? "pointer" : ""}`}
                        />
                        {!readOnly && (
                          <div
                            className={`${styles.overlay} text-danger`}
                            onClick={() =>
                              handleChange({
                                target: { name: "painting_ids", value: next }
                              })
                            }
                          >
                            <IconImage iconClass="trash-fill" />
                          </div>
                        )}
                      </div>
                    </Col>
                  );
                })}
              </Row>
              {attachedItems.length === 0 && (
                <div className="text-muted fst-italic">
                  No paintings attached
                </div>
              )}
            </div>

            {/* Available Paintings */}
            {!readOnly && (
              <div className="mb-4">
                <Form.Label>Available Paintings</Form.Label>
                <Row className="flex-nowrap overflow-auto">
                  {availableItems.map((item) => {
                    const isDisabled = item.isUnavailable;
                    const next = [...selIds, item.id];
                    const tile = (
                      <div
                        className={`${styles.ratioWrapper} ratio ratio-4x3 position-relative rounded overflow-hidden ${
                          isDisabled ? styles.unavailable : ""
                        }`}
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
                          className="w-100 h-100 object-fit-cover rounded"
                        />
                        <div className={styles.overlay}>
                          {!isDisabled && (
                            <IconImage iconClass="plus-circle-fill" />
                          )}
                        </div>
                      </div>
                    );

                    return (
                      <Col
                        key={item.id}
                        xs={6} md={4} lg={3}
                        className="flex-shrink-0 px-2"
                      >
                        {isDisabled ? (
                          <OverlayTrigger
                            placement="top"
                            trigger={["hover", "focus"]}
                            overlay={
                              <Tooltip id={`tooltip-${item.id}`}>
                                {item.unavailable_ranges?.map((r, i) => (
                                  <div key={i}>
                                    <div>
                                      <strong>Unavailable:</strong>{" "}
                                      {fmt(r.start)} – {fmt(r.end)}
                                    </div>
                                    {r.name && (
                                      <div className="fst-italic text-light">
                                        ({r.name})
                                      </div>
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
                  <div className="text-muted fst-italic">
                    No paintings available
                  </div>
                )}
              </div>
            )}

            {/* Submission Buttons */}
            <div className="d-flex justify-content-end gap-2">
              <Button variant="secondary" onClick={onCancel}>
                {readOnly ? "Close" : "Cancel"}
              </Button>
              {!readOnly && !formData.exhibition_id && (
                <Button
                  className="btn-draft"
                  onClick={() =>
                    handleSubmitRaw({ ...formData, is_published: false })
                  }
                >
                  Save as Draft
                </Button>
              )}
              {!readOnly && (
                <Button
                  className="btn-brown"
                  onClick={() =>
                    handleSubmitRaw({ ...formData, is_published: true })
                  }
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
