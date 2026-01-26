import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

export const logEvent = async ({
  orId,
  eventType,
  compliant,
  caseId,
}) => {
  await addDoc(collection(db, "events"), {
    orId,
    eventType,
    compliant,
    caseId,
    timestamp: serverTimestamp(),
  });
};
