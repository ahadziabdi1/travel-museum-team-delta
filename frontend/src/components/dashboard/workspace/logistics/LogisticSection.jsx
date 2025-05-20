import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  selectFormVisible,
  selectFormType,
  selectSelectedEntity,
  selectFormReadOnly,
} from "@features/ui/UISelectors";
import { selectCurrentUser } from "@features/auth/AuthSelectors";
import { openForm, closeForm } from "@features/ui/UISlice";

import { useLogistics } from "./useLogistics";
import { getTableConfig } from "@helper/PreprocessTableData";
import { fetchDashboardPaintings } from "@/api/PaintingApi";
import { getDashboardExhibitions } from "@/api/ExhibitionApi";

import { Card, Form, Row, Col } from "react-bootstrap";
import TitleText from "@common/sectionTitle/SectionTitle";
import FilterSection from "../filters/FilterSection";
import GenericTable from "@/components/common/GenericTable/GenericTable";
import LogisticForm from "./logisticForm/LogisticForm"
import Pagination from "@common/PaginationComponent/PaginationComponent";
import ConfirmModal from "@/components/common/confirmModal/ConfirmModal";
import SearchableSelect from "@common/SearchableSelect/SearchableSelect";
import { useTableActions } from "@hooks/useTableAction";
import { normalizeUrl } from "@/utils/normalizeUrl";

export default function LogisticsSection() {
  const dispatch = useDispatch();
  const formVisible = useSelector(selectFormVisible);
  const formType = useSelector(selectFormType);
  const selected = useSelector(selectSelectedEntity);
  const readOnly = useSelector(selectFormReadOnly);
  const currentUser = useSelector(selectCurrentUser);

  const [filters, setFilters] = useState({});
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const [exhibitionOptions, setExhibitionOptions] = useState([]);
  const [selectedExhibitionId, setSelectedExhibitionId] = useState(null);
  const [paintingOptions, setPaintingOptions] = useState([]);
  const [selectedPaintingId, setSelectedPaintingId] = useState(null);
  const [selectedPainting, setSelectedPainting] = useState(null);

  const {
    statuses,
    total,
    loading,
    error,
    fetchStatuses,
    addStatus,
    removeStatus,
  } = useLogistics(selectedPaintingId);

  useEffect(() => {
    getDashboardExhibitions({ limit: 1000 }).then(({ data }) => {
      const options = data.exhibitions
        .filter(e => Array.isArray(e.images) && e.images.length > 0)
        .map(e => ({
          value: e.exhibition_id,
          label: e.exhibition_name || "Untitled Exhibition",
        }));
      setExhibitionOptions(options);
    });
  }, []);

  useEffect(() => {
    fetchDashboardPaintings({ limit: 1000 }).then(res => {
      let paintings = res.paintings;
      if (selectedExhibitionId) {
        paintings = paintings.filter(p =>
          Array.isArray(p.exhibitions) &&
          p.exhibitions.some(ex =>
            typeof ex === "object"
              ? ex.exhibition_id === selectedExhibitionId
              : ex === selectedExhibitionId
          )
        );
      }
      const opts = paintings.map(p => ({
        value: p.painting_id,
        label: p.painting_title,
        ...p,
      }));
      setPaintingOptions(opts);
      if (opts.length > 0) {
        setSelectedPaintingId(opts[0].value);
        setSelectedPainting(opts[0]);
      } else {
        setSelectedPaintingId(null);
        setSelectedPainting(null);
      }
    });
  }, [selectedExhibitionId]);

  useEffect(() => {
    if (selectedPaintingId) {
      fetchStatuses({
        page,
        limit: pageSize,
        status: filters.status || "",
      });
    }
  }, [selectedPaintingId, page, filters, fetchStatuses]);

  const handleSave = async (payload) => {
    await addStatus(payload);
    const lastPage = Math.ceil((total + 1) / pageSize);
    setPage(lastPage);
    await fetchStatuses({ page: lastPage, limit: pageSize });
    dispatch(closeForm());
  };

  const { handleEdit } = useTableActions("logistics", {
    onDelete: () => fetchStatuses({ page, limit: pageSize })
  });

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [toDelete, setToDelete] = useState(null);

  const onDeleteClick = (row) => {
    setToDelete(row);
    setShowDeleteModal(true);
  };
  const confirmDelete = async () => {
    await removeStatus(toDelete.painting_status_id);
    setShowDeleteModal(false);
    setToDelete(null);
  };

  const { columns, data } = getTableConfig(
    "logistics",
    statuses,
    currentUser.role,
    currentUser
  );

  return (
    <>
      <TitleText className="mb-4">Painting Logistics</TitleText>
  
      {/* SECTION: Painting selection */}
      <Card className="mb-4">
        <Card.Body>
          <Row className="gx-4 mb-3">
            <Col md={8}>
              <SearchableSelect
                label="Exhibition Filter"
                options={exhibitionOptions}
                value={selectedExhibitionId}
                onChange={setSelectedExhibitionId}
                placeholder="Select exhibition filter"
              />
  
              <SearchableSelect
                label="Painting"
                options={paintingOptions}
                value={selectedPaintingId}
                onChange={(id) => {
                  setSelectedPaintingId(id);
                  const match = paintingOptions.find(p => p.value === id);
                  setSelectedPainting(match || null);
                  setPage(1);
                }}
                placeholder="Select painting"
              />
  
              {selectedPainting && (
                <>
                  <Form.Group className="mt-3">
                    <Form.Label className="fw-semibold">Style</Form.Label>
                    <Form.Control
                      value={selectedPainting.style || "N/A"}
                      disabled
                    />
                  </Form.Group>
                  <Form.Group className="mt-3">
                    <Form.Label className="fw-semibold">Location</Form.Label>
                    <Form.Control
                      value={selectedPainting.painting_location || "N/A"}
                      disabled
                    />
                  </Form.Group>
                  <Form.Group className="mt-3 mb-0">
                    <Form.Label className="fw-semibold">Dimensions</Form.Label>
                    <Form.Control
                      value={selectedPainting.dimensions || "N/A"}
                      disabled
                    />
                  </Form.Group>
                </>
              )}
            </Col>
  
            <Col md={4}>
              <div className="w-100 h-100 bg-white rounded shadow-sm d-flex">
                <div className="ratio ratio-4x3 w-100">
                  {selectedPainting?.paintingPic_url && (
                    <img
                      src={normalizeUrl(selectedPainting.paintingPic_url)}
                      alt={selectedPainting.label}
                      className="w-100 h-100 object-fit-cover rounded"
                    />
                  )}
                </div>
              </div>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {formVisible && formType === "logistics" && (
        <div className="mb-4">
            <LogisticForm
              defaultValues={selected || {}}
              onSave={handleSave}
              onCancel={() => dispatch(closeForm())}
              readOnly={readOnly}
              paintingId={selectedPaintingId}
            />
        </div>
      )}
  
      <Card className="mb-4">
        <Card.Body>
          <FilterSection
            section="logistics"
            hideSearch={true}
            filterValues={filters}
            onFilterChange={(key, value) =>
              setFilters((f) => ({ ...f, [key]: value }))
            }
            onClearFilters={() => setFilters({})}
            onAddClick={() =>
              dispatch(openForm({ formType: "logistics", data: null }))
            }
            addDisabled={formVisible}
          />
  
          <GenericTable
            columns={columns}
            data={data}
            flag="logistics"
            onEdit={handleEdit}
            onDelete={onDeleteClick}
            rowKeyFn={(r) => r.painting_status_id}
            isLoading={loading}
            error={error}
            actionsDisabled={loading}
          />
  
          {total > pageSize && (
            <div className="d-flex justify-content-center mt-3">
              <Pagination
                currentPage={page}
                totalPages={Math.ceil(total / pageSize)}
                setCurrentPage={setPage}
              />
            </div>
          )}
        </Card.Body>
      </Card>
  
      <ConfirmModal
        show={showDeleteModal}
        title="Delete Status?"
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={confirmDelete}
        confirmText="Delete"
        cancelText="Cancel"
        confirmVariant="brown"
      >
        Are you sure you want to delete this status?
      </ConfirmModal>
    </>
  );
  
}
