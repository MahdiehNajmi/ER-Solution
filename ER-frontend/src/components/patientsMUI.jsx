import { useState, useEffect } from "react";
import { getPatients, addPatient, deletePatient } from "../api/patients";
import { useNavigate } from "react-router-dom";

import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Select,
  MenuItem,
  FormControl,
  InputLabel
} from "@mui/material";

export default function Patients() {

  const [patients, setPatients] = useState([]);
  const [message, setMessage] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [patientInfo, setPatientInfo] = useState({
    patient_name: "",
    email: "",
    telephone: "",
    membership_sts: "inactive"
  });

  const [editPatient, setEditPatient] = useState({});

  const navigate = useNavigate();

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    const data = await getPatients();
    setPatients(data);
  };

  const handleChange = (e) =>
    setPatientInfo({ ...patientInfo, [e.target.name]: e.target.value });

  const handleDelete = async (id) => {
    const result = await deletePatient(id);
    setPatients(patients.filter((p) => p.patient_id !== id));
    setMessage(result.message || result.error);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await addPatient(patientInfo);

    setMessage(result.message || result.error);

    fetchPatients();

    setPatientInfo({
      patient_name: "",
      email: "",
      telephone: "",
      membership_sts: "inactive"
    });
  };

  const openModal = (patient) => {
    setEditPatient(patient);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const handleEditChange = (e) =>
    setEditPatient({ ...editPatient, [e.target.name]: e.target.value });

  const updatePatient = async () => {

    const response = await fetch(
      `http://localhost:5001/patients/${editPatient.patient_id}`, //axios for calling api in future
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editPatient)
      }
    );

    const result = await response.json();

    if (response.ok) {
        setPatients(
        patients.map((p) =>
          p.patient_id === editPatient.patient_id ? editPatient : p
        )
      );
      setMessage(result.message);
      closeModal();
    } else {
      setMessage(result.error);
    }
  };

  return (
    <Container sx={{ mt: 4 }}>

      <Typography variant="h4" gutterBottom>
        Patients
      </Typography>

      {message && (
        <Typography sx={{ mb: 2 }}>
          {message}
        </Typography>
      )}

      {/* ADD PATIENT */}

      <Paper sx={{ p: 2, mb: 4 }}>

        <form onSubmit={handleSubmit}>

          <TextField
            label="Name"
            name="patient_name"
            value={patientInfo.patient_name}
            onChange={handleChange}
            size="small"
            sx={{ mr: 2 }}
          />

          <TextField
            label="Email"
            name="email"
            value={patientInfo.email}
            onChange={handleChange}
            size="small"
            sx={{ mr: 2 }}
          />

          <TextField
            label="Phone"
            name="telephone"
            value={patientInfo.telephone}
            onChange={handleChange}
            size="small"
            sx={{ mr: 2 }}
          />

          {/* STATUS FIELD */}

          <FormControl size="small" sx={{ mr: 2, minWidth: 130 }}>
            <InputLabel>Status</InputLabel>

            <Select
              name="membership_sts"
              value={patientInfo.membership_sts}
              label="Status"
              onChange={handleChange}
            >
              <MenuItem value="inactive">Inactive</MenuItem>
              <MenuItem value="active">Active</MenuItem>
            </Select>

          </FormControl>

          <Button
            type="submit"
            variant="contained"
          >
            Create
          </Button>

        </form>

      </Paper>

      {/* PATIENT TABLE */}

      <Paper>

        <Table>

          <TableHead>

            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>

          </TableHead>

          <TableBody>

            {patients.map((p) => (

              <TableRow key={p.patient_id}>

                <TableCell>{p.patient_id}</TableCell>
                <TableCell>{p.patient_name}</TableCell>
                <TableCell>{p.email}</TableCell>
                <TableCell>{p.telephone}</TableCell>
                <TableCell>{p.membership_sts}</TableCell>

                <TableCell>

                  <Button
                    size="small"
                    onClick={() => openModal(p)}
                  >
                    Edit
                  </Button>

                  <Button
                    size="small"
                    color="error"
                    onClick={() => handleDelete(p.patient_id)}
                  >
                    Delete
                  </Button>

                  <Button
                    size="small"
                    onClick={() =>
                      navigate(`/patientVisit/${p.patient_id}`)
                    }
                  >
                    Visits
                  </Button>

                </TableCell>

              </TableRow>

            ))}

          </TableBody>

        </Table>

      </Paper>

      {/* EDIT MODAL */}

      <Dialog open={isModalOpen} onClose={closeModal}>

        <DialogTitle>Edit Patient</DialogTitle>

        <DialogContent>

          <TextField
            label="Name"
            name="patient_name"
            fullWidth
            margin="dense"
            value={editPatient.patient_name || ""}
            onChange={handleEditChange}
          />

          <TextField
            label="Email"
            name="email"
            fullWidth
            margin="dense"
            value={editPatient.email || ""}
            onChange={handleEditChange}
          />

          <TextField
            label="Phone"
            name="telephone"
            fullWidth
            margin="dense"
            value={editPatient.telephone || ""}
            onChange={handleEditChange}
          />

          <FormControl fullWidth margin="dense">
            <InputLabel>Status</InputLabel>

            <Select
              name="membership_sts"
              value={editPatient.membership_sts || "inactive"}
              label="Status"
              onChange={handleEditChange}
            >
              <MenuItem value="inactive">Inactive</MenuItem>
              <MenuItem value="active">Active</MenuItem>
            </Select>

          </FormControl>

        </DialogContent>

        <DialogActions>

          <Button onClick={closeModal}>
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={updatePatient}
          >
            Update
          </Button>

        </DialogActions>

      </Dialog>

    </Container>
  );
}