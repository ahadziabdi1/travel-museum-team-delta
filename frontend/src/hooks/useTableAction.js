import { useDispatch, useSelector } from "react-redux";
import { openForm } from "@features/ui/UISlice";
import { selectCurrentUser } from "@features/auth/AuthSelectors";
import { toast } from "react-toastify";

import { toggleBlockUser } from "@/api/UserApi";
import { deleteMuseum } from "@/api/MuseumApi";
import { deletePainting } from "@/api/PaintingApi";
import { deleteArtist } from "@/api/ArtistApi";
import { deleteExhibition } from "@/api/ExhibitionApi";
import { deleteStatus } from "@/api/PaintingStatusApi";

export function useTableActions(flag, callbacks = {}) {
  const dispatch = useDispatch();
  const currentUser = useSelector(selectCurrentUser);

  const handleEdit = (row, readOnly = false) => {
    dispatch(openForm({ formType: flag, data: row, readOnly }));
  };

  const handleToggleBlock = async (row) => {
    try {
      const res = await toggleBlockUser(row.user_id);
      const updated = res.data.data;
      toast.success(`${updated.name} ${updated.is_blocked ? "blocked" : "unblocked"}`);
      callbacks.onBlock?.(updated);
    } catch {
      toast.error("Failed to toggle block status");
    }
  };

  const handleDelete = async (row) => {
    const isAdmin = currentUser.role === "admin";
    const isOwner = row.user_id === currentUser.user_id;

    const canDelete = isAdmin || (
      currentUser.role === "curator" &&
      (flag === "paintings" || flag === "exhibitions") &&
      isOwner
    );

    if (!canDelete) {
      toast.error("You are not allowed to delete this entry.");
      return;
    }

    try {
      switch (flag) {
        case "museums":
          await deleteMuseum(row.museum_id);
          break;
        case "paintings":
          await deletePainting(row.painting_id);
          break;
        case "exhibitions":
          await deleteExhibition(row.exhibition_id);
          break;
        case "artists":
          await deleteArtist(row.artist_id);
          break;
        case "logistics":
          await deleteStatus(row.painting_status_id);
          break;
        default:
          throw new Error("Unknown flag");
      }

      toast.success(`${flag.slice(0, -1)} deleted`);
      callbacks.onDelete?.(row);
    } catch {
      toast.error(`Failed to delete ${flag.slice(0, -1)}`);
    }
  };

  return { handleEdit, handleToggleBlock, handleDelete };
}
