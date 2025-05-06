import { useState, useCallback } from "react";
import { getUsers } from "@/api/UserApi";
import { toast } from "react-toastify";

export const useUsers = () => {
  const [users, setUsers]     = useState([]);
  const [total, setTotal]     = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");

  const fetchUsers = useCallback(
    async (page, pageSize, filters = {}, search = "") => {
      setLoading(true);
      setError("");
      try {
        const res = await getUsers(page, pageSize, { ...filters, search });
        const { users: u, total: t } = res.data.data;
        setUsers(u);
        setTotal(t);
      } catch {
        toast.error("Failed to fetch users");
        setError("Failed to fetch users");
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { users, total, loading, error, fetchUsers };
};
