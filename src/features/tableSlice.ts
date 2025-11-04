import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Row {
  id: number;
  [key: string]: any; // permet d’ajouter de nouvelles colonnes dynamiques
}

interface TableState {
  rows: Row[];
  visibleColumns: string[];
}

const initialState: TableState = {
  rows: [
    { id: 1, name: "Alice Johnson", email: "alice@example.com", age: 25, role: "Developer" },
    { id: 2, name: "Bob Smith", email: "bob@example.com", age: 30, role: "Designer" },
    { id: 3, name: "Carol White", email: "carol@example.com", age: 22, role: "Intern" },
    { id: 4, name: "David Brown", email: "david@example.com", age: 35, role: "Manager" },
    { id: 5, name: "Eva Green", email: "eva@example.com", age: 28, role: "QA Engineer" },
  ],
  visibleColumns: ["name", "email", "age", "role"],
};

const tableSlice = createSlice({
  name: "table",
  initialState,
  reducers: {
    setRows: (state, action: PayloadAction<Row[]>) => {
      state.rows = action.payload;
    },
    toggleColumnVisibility: (state, action: PayloadAction<string>) => {
      const column = action.payload;
      if (state.visibleColumns.includes(column)) {
        state.visibleColumns = state.visibleColumns.filter((c) => c !== column);
      } else {
        state.visibleColumns.push(column);
      }
    },
    addColumn: (state, action: PayloadAction<string>) => {
      const newColumn = action.payload;
      if (!state.visibleColumns.includes(newColumn)) {
        state.visibleColumns.push(newColumn);
        // ajouter la nouvelle clé dans chaque ligne
        state.rows = state.rows.map((row) => ({
          ...row,
          [newColumn]: "",
        }));
      }
    },
  },
});

export const { setRows, toggleColumnVisibility, addColumn } = tableSlice.actions;
export default tableSlice.reducer;
