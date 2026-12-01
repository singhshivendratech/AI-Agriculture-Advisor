import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import type { AdvisoryResponse, FarmInput, SavedConsultation } from '../types/agriculture';

const COLLECTION = 'consultations';

function sanitizeAdvisory(advisory: AdvisoryResponse): AdvisoryResponse {
  return {
    needsFollowUp: Boolean(advisory.needsFollowUp),
    followUpQuestion: advisory.followUpQuestion ? advisory.followUpQuestion.slice(0, 400) : null,
    summaryLine: (advisory.summaryLine || '').slice(0, 400),
    cropGuidance: {
      title: (advisory.cropGuidance?.title || '').slice(0, 200),
      points: (advisory.cropGuidance?.points || []).slice(0, 8).map((p) => String(p).slice(0, 400)),
    },
    irrigationAdvice: {
      frequency: (advisory.irrigationAdvice?.frequency || '').slice(0, 250),
      amount: (advisory.irrigationAdvice?.amount || '').slice(0, 250),
      waterSavingTips: (advisory.irrigationAdvice?.waterSavingTips || [])
        .slice(0, 8)
        .map((p) => String(p).slice(0, 400)),
    },
    soilAndFertilizer: {
      soilNote: (advisory.soilAndFertilizer?.soilNote || '').slice(0, 400),
      organicOptions: (advisory.soilAndFertilizer?.organicOptions || [])
        .slice(0, 8)
        .map((p) => String(p).slice(0, 400)),
      generalNutrientTips: (advisory.soilAndFertilizer?.generalNutrientTips || [])
        .slice(0, 8)
        .map((p) => String(p).slice(0, 400)),
    },
    pestAndDisease: {
      commonRisks: (advisory.pestAndDisease?.commonRisks || [])
        .slice(0, 8)
        .map((p) => String(p).slice(0, 400)),
      preventionSteps: (advisory.pestAndDisease?.preventionSteps || [])
        .slice(0, 8)
        .map((p) => String(p).slice(0, 400)),
      safetyNote: (advisory.pestAndDisease?.safetyNote || '').slice(0, 400),
    },
    nextStepsChecklist: (advisory.nextStepsChecklist || [])
      .slice(0, 15)
      .map((p) => String(p).slice(0, 300)),
    disclaimer: (advisory.disclaimer || '').slice(0, 400),
  };
}

export async function saveConsultation(
  userId: string,
  input: FarmInput,
  advisory: AdvisoryResponse
): Promise<string> {
  const id = crypto.randomUUID();
  const docPath = `${COLLECTION}/${id}`;
  const cleanAdv = sanitizeAdvisory(advisory);
  const checkedSteps = cleanAdv.nextStepsChecklist.map(() => false);

  try {
    await setDoc(doc(db, COLLECTION, id), {
      userId,
      stateRegion: input.stateRegion.trim().slice(0, 100),
      season: input.season,
      soilType: input.soilType,
      crop: input.crop.trim().slice(0, 100),
      suggestCrop: Boolean(input.suggestCrop),
      landSize: input.landSize.trim().slice(0, 30),
      landUnit: input.landUnit,
      waterSource: input.waterSource,
      problemOrQuestion: input.problemOrQuestion.trim().slice(0, 600),
      language: input.language,
      advisory: cleanAdv,
      checkedSteps,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, docPath);
  }
}

export async function updateConsultationChecklist(
  consultationId: string,
  checkedSteps: boolean[]
): Promise<void> {
  const docPath = `${COLLECTION}/${consultationId}`;
  try {
    await updateDoc(doc(db, COLLECTION, consultationId), {
      checkedSteps: checkedSteps.slice(0, 15).map(Boolean),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, docPath);
  }
}

export async function deleteConsultation(consultationId: string): Promise<void> {
  const docPath = `${COLLECTION}/${consultationId}`;
  try {
    await deleteDoc(doc(db, COLLECTION, consultationId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, docPath);
  }
}

export function subscribeToUserConsultations(
  userId: string,
  onData: (items: SavedConsultation[]) => void,
  onError?: (err: unknown) => void
): () => void {
  const q = query(collection(db, COLLECTION), where('userId', '==', userId));

  return onSnapshot(
    q,
    (snapshot) => {
      const items: SavedConsultation[] = snapshot.docs.map((d) => {
        const data = d.data();
        const ts = data.createdAt as Timestamp | undefined;
        return {
          id: d.id,
          userId: String(data.userId || ''),
          stateRegion: String(data.stateRegion || ''),
          season: data.season,
          soilType: data.soilType,
          crop: String(data.crop || ''),
          suggestCrop: Boolean(data.suggestCrop),
          landSize: String(data.landSize || ''),
          landUnit: data.landUnit,
          waterSource: data.waterSource,
          problemOrQuestion: String(data.problemOrQuestion || ''),
          language: data.language === 'hi' ? 'hi' : 'en',
          advisory: data.advisory as AdvisoryResponse,
          checkedSteps: Array.isArray(data.checkedSteps)
            ? data.checkedSteps.map(Boolean)
            : [],
          createdAtMs: ts && typeof ts.toMillis === 'function' ? ts.toMillis() : Date.now(),
        };
      });

      items.sort((a, b) => b.createdAtMs - a.createdAtMs);
      onData(items);
    },
    (error) => {
      if (onError) {
        onError(error);
      } else {
        handleFirestoreError(error, OperationType.LIST, COLLECTION);
      }
    }
  );
}
