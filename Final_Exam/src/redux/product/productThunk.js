import { db } from "../../services/firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "firebase/firestore";

export const fetchProducts = () => async (dispatch) => {
  const snapshot = await getDocs(collection(db, "products"));
  const data = snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
  dispatch({ type: "SET_PRODUCTS", payload: data });
};

export const addProduct = (product) => async (dispatch) => {
  await addDoc(collection(db, "products"), product);
  dispatch(fetchProducts());
};

export const deleteProduct = (id) => async (dispatch) => {
  await deleteDoc(doc(db, "products", id));
  dispatch(fetchProducts());
};

export const updateProduct = (id, updatedData) => async (dispatch) => {
  await updateDoc(doc(db, "products", id), updatedData);
  dispatch(fetchProducts());
};