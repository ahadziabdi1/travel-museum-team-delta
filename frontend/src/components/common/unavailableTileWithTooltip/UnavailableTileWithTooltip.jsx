import React, { useRef, useState, useEffect } from "react";
import { Col, Overlay, Tooltip } from "react-bootstrap";
import { normalizeUrl } from "@/utils/normalizeUrl";
import IconImage from "@/components/common/IconImage/IconImage";

export default function UnavailableTileWithTooltip({ item }) {
  const tileRef = useRef(null);
  const [showTooltip, setShowTooltip] = useState(false);
  const [target, setTarget] = useState(null);

  const fmt = (d) => new Date(d).toISOString().slice(0, 10).replace(/-/g, "/");

  // Ensure tooltip attaches correctly after painting changes
  useEffect(() => {
    setTarget(tileRef.current);
  }, [item.painting_id]);

  return (
    <>
      <Col xs={6} md={4} lg={3} className="flex-shrink-0">
        <div
          ref={tileRef}
          className="tile-wrapper"
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
        >
          <div className="ratio ratio-4x3 ratio-wrapper unavailable">
            <img
              src={normalizeUrl(item.paintingPic_url)}
              alt={item.painting_title}
              className="w-100 h-100 object-fit-cover rounded image"
            />
            <div className="overlay">
            <IconImage iconClass="ban block-icon text-secondary" />
            </div>
          </div>
        </div>
      </Col>

      {target && (
        <Overlay
          target={target}
          show={showTooltip}
          placement="top"
          containerPadding={10}
        >
          <Tooltip id={`tooltip-${item.painting_id}`}>
            {item.unavailable_ranges?.map((r, i) => (
              <div key={i}>
                <strong>Unavailable:</strong> {fmt(r.start)} – {fmt(r.end)}
                {r.name && <div className="fst-italic">({r.name})</div>}
              </div>
            ))}
          </Tooltip>
        </Overlay>
      )}
    </>
  );
}
