import React, { useState, useEffect } from "react";
import { Form, Spinner, Alert, Button } from "react-bootstrap";
import { useSelector } from "react-redux";
import GenericForm from "@/components/common/GenericForm/GenericForm";
import HorizontalScrollGallery from "@/components/horizontalScrollGallery/HorizontalScrollGallery";
import { selectSelectedEntity } from "@features/ui/UISelectors";
import {
  getExhibitionById,
  getAvailablePaintings,
} from "@/api/ExhibitionApi";
import { exhibitionPayload } from "@/helper/BuildPayload";
import { normalizeUrl } from "@/utils/normalizeUrl";
import IconImage from "@/components/common/IconImage/IconImage";

export default function ExhibitionForm({ onSave, onCancel, readOnly }) {
  const selected = useSelector(selectSelectedEntity) || {};
  const exhibitionId = selected.exhibition_id ?? null;

  const [attachedPaintings, setAttachedPaintings] = useState([]);
  const [availablePaintings, setAvailablePaintings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;
    (async () => {
      setLoading(true);
      setError("");

      try {
        if (exhibitionId) {
          const resEx = await getExhibitionById(exhibitionId);
          if (!isMounted) return;
          setAttachedPaintings(resEx.data.paintings);

          const { data: avail } = await getAvailablePaintings(exhibitionId);
          if (!isMounted) return;
          setAvailablePaintings(avail);
        } else {
          setAttachedPaintings([]);

          const { data: avail } = await getAvailablePaintings();
          if (!isMounted) return;
          setAvailablePaintings(avail);
        }
      } catch (err) {
        console.error(err);
        if (!isMounted) return;
        setError("Failed to load paintings");
      } finally {
        if (isMounted) setLoading(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [exhibitionId]);

  if (loading) return <Spinner animation="border" className="m-4" />;
  if (error) return <Alert variant="danger" className="m-4">{error}</Alert>;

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
      hideDefaultButtons={true}
    >
      {({ formData, handleChange, handleSubmitRaw }) => {
        const selIds = formData.painting_ids || [];
        const all = [...attachedPaintings, ...availablePaintings];

        const attachedItems = all.filter((p) =>
          selIds.includes(p.painting_id)
        );
        const availableItems = all.filter(
          (p) => !selIds.includes(p.painting_id)
        );

        return (
          <>
            {/* Attached Paintings */}
            <div className="mb-4 attachedPaintings">
              <Form.Label>Attached Paintings</Form.Label>
              <HorizontalScrollGallery
                items={attachedItems.map((p) => ({
                  id: p.painting_id,
                  imageUrl: normalizeUrl(p.paintingPic_url),
                  title: p.painting_title,
                }))}
                renderItem={(item) => {
                  const nextIds = selIds.filter((id) => id !== item.id);
                  return (
                    <div className="painting-item-wrapper">
                      <div className="ratio ratio-4x3 overflow-hidden rounded-3 position-relative">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className={`w-100 h-100 object-fit-cover rounded ${!readOnly ? "pointer" : ""}`}
                        />
                        {!readOnly && (
                          <div
                            className="painting-icon-overlay text-danger"
                            onClick={() =>
                              handleChange({
                                target: {
                                  name: "painting_ids",
                                  value: nextIds,
                                },
                              })
                            }
                          >
                            <IconImage iconClass="trash-fill" />
                          </div>
                        )}
                      </div>
                    </div>
                  );
                }}
              />
              {attachedItems.length === 0 && (
                <div className="text-muted fst-italic">No paintings attached</div>
              )}
            </div>

            {/* Available Paintings */}
            {!readOnly && (
              <div className="mb-4 availablePaintings">
                <Form.Label>Available Paintings</Form.Label>
                <HorizontalScrollGallery
                  items={availableItems.map((p) => ({
                    id: p.painting_id,
                    imageUrl: normalizeUrl(p.paintingPic_url),
                    title: p.painting_title,
                  }))}
                  renderItem={(item) => {
                    const nextIds = [...selIds, item.id];
                    return (
                      <div className="painting-item-wrapper">
                        <div className="ratio ratio-4x3 overflow-hidden rounded-3 position-relative">
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="w-100 h-100 object-fit-cover rounded pointer"
                          />
                          <div
                            className="painting-icon-overlay text-success"
                            onClick={() =>
                              handleChange({
                                target: {
                                  name: "painting_ids",
                                  value: nextIds,
                                },
                              })
                            }
                          >
                            <IconImage iconClass="plus-circle-fill" />
                          </div>
                        </div>
                      </div>
                    );
                  }}
                />
                {availableItems.length === 0 && (
                  <div className="text-muted fst-italic">No paintings available</div>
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
                    handleSubmitRaw({
                      ...formData,
                      exhibition_id: selected?.exhibition_id,
                      is_published: false
                    })
                  }
                >
                  Save as Draft
                </Button>
              )}

              {!readOnly && (
                <Button
                  className="btn-brown"
                  onClick={() =>
                    handleSubmitRaw({
                      ...formData,
                      exhibition_id: selected?.exhibition_id,
                      is_published: true,
                    })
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
