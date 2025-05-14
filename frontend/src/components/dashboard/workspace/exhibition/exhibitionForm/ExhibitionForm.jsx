// src/components/dashboard/workspace/exhibition/ExhibitionForm.jsx
import React, { useState, useEffect } from "react";
import { Form, Spinner, Alert } from "react-bootstrap";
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

export default function ExhibitionForm({ onSave, onCancel, readOnly }) {
  const selected     = useSelector(selectSelectedEntity) || {};
  const exhibitionId = selected.exhibition_id ?? null;

  const [attachedPaintings, setAttachedPaintings]   = useState([]);
  const [availablePaintings, setAvailablePaintings] = useState([]);
  const [loading, setLoading]                       = useState(true);
  const [error, setError]                           = useState("");

  useEffect(() => {
    let isMounted = true;
    (async () => {
      setLoading(true);
      setError("");
      try {
        if (exhibitionId) {
          // load attached paintings
          const resEx = await getExhibitionById(exhibitionId);
          if (!isMounted) return;
          setAttachedPaintings(resEx.data.paintings);

          // load only the not-attached ones
          const avail = await getAvailablePaintings(exhibitionId);
          if (!isMounted) return;
          setAvailablePaintings(avail);
        } else {
          // new exhibition: nothing attached, everything available
          setAttachedPaintings([]);
          const avail = await getAvailablePaintings();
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
    return () => { isMounted = false; };
  }, [exhibitionId]);

  if (loading) return <Spinner animation="border" className="m-4" />;
  if (error)   return <Alert variant="danger" className="m-4">{error}</Alert>;

  return (
    <GenericForm
      flag="exhibitions"
      defaultValues={{
        ...selected,
        // start with any already-attached painting IDs
        painting_ids: attachedPaintings.map(p => p.painting_id),
      }}
      onSave={onSave}
      onCancel={onCancel}
      readOnly={readOnly}
      buildPayload={exhibitionPayload}
    >
      {({ formData, handleChange }) => {
        const selIds = formData.painting_ids || [];
        const all    = [...attachedPaintings, ...availablePaintings];

        // split into two lists
        const attachedItems  = all.filter(p => selIds.includes(p.painting_id));
        const availableItems = all.filter(p => !selIds.includes(p.painting_id));

        return (
          <>
            {/* Attached */}
            <div className="mb-4">
              <Form.Label>Attached Paintings</Form.Label>
              <HorizontalScrollGallery
                items={attachedItems.map(p => ({
                  id:       p.painting_id,
                  imageUrl: normalizeUrl(p.paintingPic_url),
                  title:    p.painting_title,
                }))}
                renderItem={item => {
                  const nextIds = selIds.filter(id => id !== item.id);
                  return (
                    <div
                      onClick={() =>
                        handleChange({
                          target: { name: "painting_ids", value: nextIds }
                        })
                      }
                      style={{ cursor: "pointer" }}
                    >
                      <div className="ratio ratio-4x3 overflow-hidden rounded-3">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-100 h-100 object-fit-cover rounded"
                        />
                      </div>
                    </div>
                  );
                }}
              />
            </div>

            {/* Available */}
            <div className="mb-4">
              <Form.Label>Available Paintings</Form.Label>
              <HorizontalScrollGallery
                items={availableItems.map(p => ({
                  id:       p.painting_id,
                  imageUrl: normalizeUrl(p.paintingPic_url),
                  title:    p.painting_title,
                }))}
                renderItem={item => {
                  const nextIds = [...selIds, item.id];
                  return (
                    <div
                      onClick={() =>
                        handleChange({
                          target: { name: "painting_ids", value: nextIds }
                        })
                      }
                      style={{ cursor: "pointer" }}
                    >
                      <div className="ratio ratio-4x3 overflow-hidden rounded-3">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-100 h-100 object-fit-cover rounded"
                        />
                      </div>
                    </div>
                  );
                }}
              />
            </div>
          </>
        );
      }}
    </GenericForm>
  );
}
