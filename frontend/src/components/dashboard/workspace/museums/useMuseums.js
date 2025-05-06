// src/components/dashboard/workspace/museums/useMuseums.js
import { useState, useCallback } from "react";
import { toast } from "react-toastify";
import { getMuseums } from "@/api/MuseumApi";

export function useMuseums() {
  const [museums, setMuseums] = useState([]);
  const [total,   setTotal]   = useState(0);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");

  const fetchMuseums = useCallback(
    // exactly the same signature as useUsers
    async (page = 1, pageSize = 10, filters = {}, search = "") => {
      void filters; 
      setLoading(true);
      setError("");
      try {
        const { data: rows, total: count } = await getMuseums(
          page,
          pageSize,
          search
        );
        setMuseums(rows);
        setTotal(count);
      } catch {
        toast.error("Failed to fetch museums");
        setError("Failed to fetch museums");
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { museums, total, loading, error, fetchMuseums };
}
