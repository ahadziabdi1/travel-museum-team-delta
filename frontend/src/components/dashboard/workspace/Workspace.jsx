import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Container, Row, Col } from "react-bootstrap";
import { closeForm } from "@features/ui/UISlice";
import { selectSelectedTab } from "@features/ui/UISelectors";
import { selectCurrentUser } from "@features/auth/AuthSelectors";

import DashboardOverview from "@components/dashboard/workspace/dataDashboardOverview/dashboardOverview/DashboardOverview";
import LogisticSection from "./logistics/LogisticSection";
import UserSection from "./users/UserSection";
import MuseumSection from "./museums/MuseumSection";
import ArtistSection from "./artists/ArtistSection";
import PaintingSection from "./paintings/PaintingSection";
import ExhibitionSection from "./exhibition/ExhibitionSection";
import DraftSection from "./drafts/DraftSection"
import NotificationSection from "./notifications/NotificationSection";


export default function Workspace() {
  const dispatch = useDispatch();
  const selected = useSelector(selectSelectedTab);
  const currentUser = useSelector(selectCurrentUser);

  useEffect(() => {
    dispatch(closeForm());
  }, [selected, dispatch]);
  return (
    <Container fluid className="py-4">
      <Row className="justify-content-center">
        <Col xs={12} lg={11} xl={10}>
          {selected === "dashboard" && (<DashboardOverview role={currentUser.role} />)}

          {selected === "users" && (<UserSection />)}

          {selected === "exhibitions" && (<ExhibitionSection />)}

          {selected === "drafts" && (<DraftSection />)}

          {selected === "museums" && <MuseumSection />}

          {selected === "paintings" && (<PaintingSection />)}

          {selected === "artists" && (<ArtistSection />)}

          {selected === "logistics" && (<LogisticSection />)}

          {selected === "notifications" && (<NotificationSection />)}
        </Col>
      </Row>
    </Container>
  );
}
