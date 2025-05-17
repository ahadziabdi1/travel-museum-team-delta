import React, { useState, useEffect } from "react";
import { Spinner, Button, OverlayTrigger, Tooltip } from "react-bootstrap";
import HorizontalScrollGallery from "@/components/horizontalScrollGallery/HorizontalScrollGallery";
import IconImage from "@/components/common/IconImage/IconImage";
import { normalizeUrl } from "@/utils/normalizeUrl";
import { getAvailablePaintings } from "@/api/ExhibitionApi";
import styles from "@/components/dashboard/workspace/exhibition/exhibitionForm/ExhibitionForm.module.css";

export default function PaintingPicker({
  exhibitionId,
  attached = [],
  formData,
  handleChange,
  handleSubmitRaw,
  onCancel,
  readOnly
}) {
  const { start_date, end_date, painting_ids = [] } = formData;
  const paintingIdsKey = JSON.stringify(painting_ids);

  const [available, setAvailable] = useState([]);
  const [loadingAvail, setLoadingAvail] = useState(false);

  useEffect(() => {
    if (!start_date || !end_date) {
      setAvailable([]);
      return;
    }

    let cancelled = false;
    setLoadingAvail(true);

    getAvailablePaintings(exhibitionId, start_date, end_date)
      .then(({ data }) => {
        if (cancelled) return;
        const combined = [
          ...(data.available  || []).map(p => ({ ...p, isUnavailable: false })),
          ...(data.unavailable|| []).map(p => ({ ...p, isUnavailable: true }))
        ];
        const unique = Array.from(
          new Map(combined.map(p => [p.painting_id, p])).values()
        );
        setAvailable(unique);
      })
      .finally(() => {
        if (!cancelled) setLoadingAvail(false);
      });

    return () => { cancelled = true; };
  }, [exhibitionId, start_date, end_date, paintingIdsKey]);

  const selIds = painting_ids;
  const all    = [...attached, ...available];
  const attachedItems  = all.filter(p => selIds.includes(p.painting_id));
  const availableItems = all.filter(p => !selIds.includes(p.painting_id));

  const fmtDate = iso => iso && new Date(iso).toISOString().slice(0,10).replace(/-/g, "/");

  return (
    <>
      <HorizontalScrollGallery
        title="Attached Paintings"
        items={attachedItems}
        noItemsMessage="No paintings attached"
        renderItem={item => {
          const remaining = selIds.filter(id => id !== item.painting_id);
          return (
            <div
              key={item.painting_id}
              className={`${styles.ratioWrapper} ratio ratio-4x3 position-relative rounded overflow-hidden ${item.isUnavailable ? styles.unavailable : ""}`}
              onClick={() => !readOnly && handleChange({ target: { name: "painting_ids", value: remaining } })}
            >
              <img
                src={normalizeUrl(item.paintingPic_url)}
                alt={item.painting_title}
                className="w-100 h-100 object-fit-cover rounded"
              />
              {!readOnly && (
                <div className={`${styles.overlay} text-danger`}>
                  <IconImage iconClass="trash-fill" />
                </div>
              )}
            </div>
          );
        }}
      />
      {!readOnly && (
        <>
          {loadingAvail ? (
            <div className="text-center my-4">
              <Spinner animation="border" />
            </div>
          ) : (
            <HorizontalScrollGallery
              title="Available Paintings"
              items={availableItems}
              noItemsMessage="No paintings available"
              renderItem={item => {
                const disabled = item.isUnavailable;
                const next     = [...selIds, item.painting_id];
                const overlayIcon = disabled
                  ? null
                  : <IconImage iconClass="plus-circle-fill" />;

                const content = (
                  <div
                    key={item.painting_id}
                    className={`${styles.ratioWrapper} ratio ratio-4x3 position-relative rounded overflow-hidden ${disabled?styles.unavailable:""}`}
                    onClick={() => !disabled && handleChange({ target:{ name: "painting_ids", value: next } })}
                  >
                    <img
                      src={normalizeUrl(item.paintingPic_url)}
                      alt={item.painting_title}
                      className="w-100 h-100 object-fit-cover rounded"
                    />
                    <div className={styles.overlay}>
                      {overlayIcon}
                    </div>
                  </div>
                );
                return disabled ? (
                  <OverlayTrigger
                    key={item.painting_id}
                    placement="top"
                    overlay={
                      <Tooltip id={`tip-${item.painting_id}`}>
                        {item.unavailable_ranges?.map((r,i) => (
                          <div key={i}>
                            <strong>Unavailable:</strong> {fmtDate(r.start)} – {fmtDate(r.end)}
                            {r.name && <div className="fst-italic">({r.name})</div>}
                          </div>
                        ))}
                      </Tooltip>
                    }
                  >
                    {content}
                  </OverlayTrigger>
                ) : content;
              }}
            />
          )}
        </>
      )}
      <div className="d-flex justify-content-end gap-2 mt-4">
        <Button variant="secondary" onClick={onCancel}>
          {readOnly ? "Close" : "Cancel"}
        </Button>
        {!readOnly && !painting_ids.length && (
          <Button className="btn-draft" onClick={() => handleSubmitRaw({ ...formData, is_published: false })}>
            Save as Draft
          </Button>
        )}
        {!readOnly && (
          <Button className="btn-brown" onClick={() => handleSubmitRaw({ ...formData, is_published: true })}>
            Save and Publish
          </Button>
        )}
      </div>
    </>
  );
}
