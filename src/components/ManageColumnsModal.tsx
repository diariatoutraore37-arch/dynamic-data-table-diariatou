"use client";

import React, { useState } from "react";
import {
  Modal,
  Box,
  Typography,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Button,
  TextField,
} from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store/store";
import { toggleColumnVisibility, addColumn } from "../features/tableSlice";

interface ManageColumnsModalProps {
  open: boolean;
  onClose: () => void;
}

const ManageColumnsModal: React.FC<ManageColumnsModalProps> = ({ open, onClose }) => {
  const { visibleColumns } = useSelector((state: RootState) => state.table);
  const dispatch = useDispatch();
  const [newColumn, setNewColumn] = useState("");

  const allColumns = ["name", "email", "age", "role", ...visibleColumns.filter((c) => !["name", "email", "age", "role"].includes(c))];

  const handleToggle = (col: string) => {
    dispatch(toggleColumnVisibility(col));
  };

  const handleAddColumn = () => {
    if (newColumn.trim() === "") return;
    dispatch(addColumn(newColumn.toLowerCase()));
    setNewColumn("");
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          bgcolor: "background.paper",
          boxShadow: 24,
          p: 4,
          borderRadius: 2,
          width: 320,
        }}
      >
        <Typography variant="h6" mb={2}>
          Manage Columns
        </Typography>

        {/* 🔹 Champ pour ajouter une nouvelle colonne */}
        <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
          <TextField
            label="New column"
            size="small"
            value={newColumn}
            onChange={(e) => setNewColumn(e.target.value)}
            fullWidth
          />
          <Button variant="contained" onClick={handleAddColumn}>
            Add
          </Button>
        </Box>

        {/* 🔹 Liste des colonnes existantes */}
        <FormGroup>
          {allColumns.map((col) => (
            <FormControlLabel
              key={col}
              control={
                <Checkbox
                  checked={visibleColumns.includes(col)}
                  onChange={() => handleToggle(col)}
                />
              }
              label={col.toUpperCase()}
            />
          ))}
        </FormGroup>

        <Button variant="contained" sx={{ mt: 2 }} fullWidth onClick={onClose}>
          Close
        </Button>
      </Box>
    </Modal>
  );
};

export default ManageColumnsModal;
