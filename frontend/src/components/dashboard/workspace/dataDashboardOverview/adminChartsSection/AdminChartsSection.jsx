import React, { useState } from "react";
import { Row, Col, Card } from "react-bootstrap";
import DropdownFilter from "@/components/common/dropDownFilter/DropDownFilter";
import UserGrowthChart from "@/components/dashboard/workspace/dataDashboardOverview/userGrowthChart/UserGrowthChart";
import ExhibitionRatingsChart from "@/components/dashboard/workspace/dataDashboardOverview/exhibitionRatingsChart/ExhibitionRatingsChart";
import TopFavoritedPaintingsChart from "@/components/dashboard/workspace/dataDashboardOverview/topFavoritedPaintingsChart/TopFavoritedPaintingsChart";
import CuratorStatsBarChart from "@/components/dashboard/workspace/dataDashboardOverview/curatorStatsBarChart/CuratorStatsBarChart";

const metricOptions = [
    { value: "total", label: "Total Users" },
    { value: "visitor", label: "Users" },
    { value: "curator", label: "Curators" },
];

const curatorFilterOptions = [
    { value: "paintings", label: "Paintings" },
    { value: "exhibitions", label: "Exhibitions" },
    { value: "artists", label: "Artists" },
];

export default function AdminChartsSection({ selectedMetric, onMetricChange, filter, onFilterChange }) {
    const [curatorFilter, setCuratorFilter] = useState("paintings");

    const capitalizeFirstLetter = (string) => {
        return string.charAt(0).toUpperCase() + string.slice(1);
    };

    return (
        <>
            <Col xs={12}>
                <div className="p-3 border rounded bg-white shadow-sm">
                    <div className="d-flex justify-content-between align-items-center mx-4 mb-4">
                        <Card.Title className="mb-0 dark-text">Total User Overview</Card.Title>
                        <DropdownFilter
                            label="Select Metric"
                            value={selectedMetric}
                            options={metricOptions}
                            onChange={onMetricChange}
                        />
                    </div>
                    <UserGrowthChart selectedMetric={selectedMetric} />
                </div>
            </Col>

            <Row className="mt-4">
                <Col md={6}>
                    <div className="p-3 border rounded bg-white shadow-sm h-100">
                        <div className="d-flex justify-content-between align-items-center mx-4 mb-4">
                            <Card.Title className="mb-0 dark-text">
                                Top 8 Exhibitions by {filter === "averageRating" ? "Average Rating" : "Total Reviews"}
                            </Card.Title>
                            <DropdownFilter
                                label="Sort By"
                                value={filter}
                                options={[
                                    { value: "averageRating", label: "Average Rating" },
                                    { value: "totalReviews", label: "Total Reviews" },
                                ]}
                                onChange={onFilterChange}
                            />
                        </div>
                        <ExhibitionRatingsChart filter={filter} onFilterChange={onFilterChange} />
                    </div>
                </Col>
                <Col md={6}>
                    <div className="p-3 border rounded bg-white shadow-sm h-100">
                        <div className="d-flex justify-content-between align-items-center mx-4 mb-4">
                            <Card.Title className="mb-0 dark-text">Top 5 Most Favorited Paintings</Card.Title>
                        </div>
                        <TopFavoritedPaintingsChart />
                    </div>
                </Col>
            </Row>

            <Row className="mt-4">
                <Col xs={12}>
                    <div className="p-3 border rounded bg-white shadow-sm">
                        <div className="d-flex justify-content-between align-items-center mx-4 mb-4">
                            <Card.Title className="mb-0 dark-text">
                                Top 5 Curators With Most {capitalizeFirstLetter(curatorFilter)}
                            </Card.Title>
                            <DropdownFilter
                                label="Filter by"
                                value={curatorFilter}
                                options={curatorFilterOptions}
                                onChange={(value) => setCuratorFilter(value)}
                            />
                        </div>
                        <CuratorStatsBarChart filter={curatorFilter} />
                    </div>
                </Col>
            </Row>
        </>
    );
}
