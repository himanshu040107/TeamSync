import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  deleteDocument,
  getDocuments,
  saveDocuments,
} from "../api/documentsApi.js";

export const useDocuments = (ownerId) => {
  const queryClient = useQueryClient();
  const queryKey = ["documents", ownerId];

  const documentsQuery = useQuery({
    queryKey,
    queryFn: () => getDocuments(ownerId),
    enabled: Boolean(ownerId),
  });

  const uploadMutation = useMutation({
    mutationFn: (files) => saveDocuments(files, ownerId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
  });

  const deleteMutation = useMutation({
    mutationFn: (documentId) => deleteDocument(documentId, ownerId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
  });

  return { documentsQuery, uploadMutation, deleteMutation };
};
