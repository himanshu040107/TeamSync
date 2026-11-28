const DATABASE_NAME = "team-sync-document-library";
const DATABASE_VERSION = 1;
const STORE_NAME = "documents";

const openDocumentsDatabase = () =>
  new Promise((resolve, reject) => {
    if (!globalThis.indexedDB) {
      reject(new Error("This browser does not support local document storage."));
      return;
    }

    const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        database.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

const runTransaction = async (mode, action) => {
  const database = await openDocumentsDatabase();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, mode);
    const store = transaction.objectStore(STORE_NAME);
    let result;

    try {
      result = action(store);
    } catch (error) {
      database.close();
      reject(error);
      return;
    }

    transaction.oncomplete = () => {
      database.close();
      resolve(result?.result ?? result);
    };
    transaction.onerror = () => {
      database.close();
      reject(transaction.error);
    };
    transaction.onabort = () => {
      database.close();
      reject(transaction.error || new Error("Document storage was interrupted."));
    };
  });
};

export const getDocuments = async (ownerId) => {
  const documents = await runTransaction("readonly", (store) => store.getAll());
  return documents
    .filter((document) => document.ownerId === ownerId)
    .sort((first, second) => second.uploadedAt.localeCompare(first.uploadedAt));
};

export const saveDocuments = async (files, ownerId) => {
  const database = await openDocumentsDatabase();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);
    const savedDocuments = Array.from(files).map((file) => {
      const document = {
        id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
        ownerId,
        name: file.name,
        type: file.type || "application/octet-stream",
        size: file.size,
        uploadedAt: new Date().toISOString(),
        blob: file,
      };
      store.add(document);
      return document;
    });

    transaction.oncomplete = () => {
      database.close();
      resolve(savedDocuments);
    };
    transaction.onerror = () => {
      database.close();
      reject(transaction.error);
    };
    transaction.onabort = () => {
      database.close();
      reject(transaction.error || new Error("Could not save documents."));
    };
  });
};

export const deleteDocument = async (documentId, ownerId) => {
  const database = await openDocumentsDatabase();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);
    const request = store.get(documentId);

    request.onsuccess = () => {
      if (request.result?.ownerId === ownerId) {
        store.delete(documentId);
      }
    };
    transaction.oncomplete = () => {
      database.close();
      resolve();
    };
    transaction.onerror = () => {
      database.close();
      reject(transaction.error);
    };
    transaction.onabort = () => {
      database.close();
      reject(transaction.error || new Error("Could not delete this document."));
    };
  });
};
