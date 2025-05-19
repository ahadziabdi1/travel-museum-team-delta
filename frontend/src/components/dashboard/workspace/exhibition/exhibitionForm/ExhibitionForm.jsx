import React, { useState, useEffect } from "react";
import {
  Row, Col, Form, Spinner, Alert, Button
} from "react-bootstrap";
import { useSelector } from "react-redux";
import GenericForm from "@/components/common/GenericForm/GenericForm";
import { selectSelectedEntity } from "@features/ui/UISelectors";
import { getExhibitionById } from "@/api/ExhibitionApi";
import { exhibitionPayload } from "@/helper/BuildPayload";
import { normalizeUrl } from "@/utils/normalizeUrl";
import IconImage from "@/components/common/IconImage/IconImage";
import PaintingSelector from "./paintingSelector/PaintingSelector";
import { toast } from "react-toastify";
import UnavailableTileWithTooltip from "@/components/common/UnavailableTileWithTooltip/UnavailableTileWithTooltip";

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
      try {
        if (exhibitionId) {
          const { data } = await getExhibitionById(exhibitionId);
          if (!isMounted) return;
          setAttachedPaintings(data.paintings || []);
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

        const {
          attachedItems,
          availableItems,
          unavailableItems
        } = PaintingSelector({
          exhibitionId,
          painting_ids: selIds,
          attachedPaintings,
          start_date: formData.start_date,
          end_date: formData.end_date
        });

        const hasUnavailableAttached = attachedItems.some(p => p.isUnavailable);

        const handleSubmit = (isPublishing) => {
          if (isPublishing && hasUnavailableAttached) {
            toast.error("Cannot publish exhibition with unavailable paintings.");
            return;
          }
          handleSubmitRaw({ ...formData, is_published: isPublishing });
        };

        return (
          <>
            {/* Attached Paintings */}
            <div className="mb-4">
              <Form.Label>Attached Paintings</Form.Label>
              <Row className="flex-nowrap overflow-auto gx-2">
                {attachedItems.map(item => {
                  const next = selIds.filter(id => id !== item.painting_id);

                  if (item.isUnavailable) {
                    return (
                      <UnavailableTileWithTooltip
                        key={`att-${item.painting_id}-${item.unavailable_ranges?.length || 0}`}
                        item={item}
                        onClick={() =>
                          !readOnly &&
                          handleChange({ target: { name: "painting_ids", value: next } })
                        }
                        isAttached
                      />
                    );
                  }
                  return (
                    <Col key={item.painting_id} xs={6} md={4} lg={3} className="flex-shrink-0">
                      <div className="tile-wrapper">
                        <div
                          className="ratio ratio-4x3 ratio-wrapper"
                          onClick={() =>
                            !readOnly &&
                            handleChange({ target: { name: "painting_ids", value: next } })
                          }
                        >
                          <img
                            src={normalizeUrl(item.paintingPic_url)}
                            alt={item.painting_title}
                            className="w-100 h-100 object-fit-cover rounded image"
                          />
                          {!readOnly && (
                            <div className="overlay text-danger">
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
                    const next = [...selIds, item.painting_id];
                    return (
                      <Col key={item.painting_id} xs={6} md={4} lg={3} className="flex-shrink-0">
                        <div className="tile-wrapper">
                          <div
                            className="ratio ratio-4x3 ratio-wrapper"
                            onClick={() =>
                              handleChange({ target: { name: "painting_ids", value: next } })
                            }
                          >
                            <img
                              src={normalizeUrl(item.paintingPic_url)}
                              alt={item.painting_title}
                              className="w-100 h-100 object-fit-cover rounded image"
                            />
                            <div className="overlay">
                              <IconImage iconClass="plus-circle-fill text-success" />
                            </div>
                          </div>
                        </div>
                      </Col>
                    );
                  })}

                  {unavailableItems.map(item => (
                    <UnavailableTileWithTooltip
                      key={`un-${item.painting_id}-${item.unavailable_ranges?.length || 0}`}
                      item={item}
                    />
                  ))}
                </Row>
              </div>
            )}

            {/* Buttons */}
            <div className="d-flex justify-content-end gap-2">
              <Button variant="secondary" onClick={onCancel}>
                {readOnly ? "Close" : "Cancel"}
              </Button>
              {!readOnly && !formData.exhibition_id && (
                <Button className="btn-draft" onClick={() => handleSubmit(false)}>
                  Save as Draft
                </Button>
              )}
              {!readOnly && (
                <Button className="btn-brown" onClick={() => handleSubmit(true)}>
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
