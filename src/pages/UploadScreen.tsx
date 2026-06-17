import React, { useState } from "react";
import { Card, Button, Table, Form, Alert } from "react-bootstrap";
import Papa from "papaparse";
import { commerceSchema } from "../schemas/commerceSchema";
import type { Commerce } from "../schemas/commerceSchema";
import { commerceService } from "../services/commerceService";
import toast from "react-hot-toast";

const UploadScreen = () => {
  const [data, setData] = useState<Commerce[]>([]);
  const [fileName, setFileName] = useState<string>("");
  const [errors, setErrors] = useState<any[]>([]);
  const [rawFile, setRawFile] = useState<File | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith(".csv")) {
      toast.error("Por favor, selecciona un archivo CSV.");
      return;
    }

    setRawFile(file);
    setFileName(file.name);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const parsedData = (results.data || []) as any[];
        const validationErrors: any[] = [];

        parsedData.forEach((row, index) => {
          if (!row) return;
          const result = commerceSchema.safeParse(row);
          if (!result.success) {
            validationErrors.push({
              row: index + 1,
              errors: result.error?.errors || [],
            });
          }
        });

        setData(parsedData);
        setErrors(validationErrors);

        if (validationErrors.length > 0) {
          toast.error(
            `Se encontraron ${validationErrors.length} filas con errores de formato.`,
          );
        } else {
          toast.success("Archivo procesado correctamente para vista previa.");
        }
      },
      error: (error) => {
        toast.error("Error al leer el archivo CSV.");
        console.error(error);
      },
    });
  };

  const handleSend = async () => {
    if (!rawFile) {
      toast.error("No hay archivo para enviar.");
      return;
    }

    const uploadPromise = commerceService.uploadCSV(rawFile);

    toast.promise(uploadPromise, {
      loading: "Enviando archivo al servidor...",
      success: "Archivo cargado y procesado exitosamente.",
      error: (err) => {
        console.error("Upload error:", err);
        if (err.response?.status === 400) {
          return "Error 400: El servidor rechazó el archivo. Verifica el formato.";
        }
        return "Error al conectar con el servidor. Revisa la consola.";
      },
    });
  };

  return (
    <Card className="shadow-sm">
      <Card.Header className="bg-primary text-white">
        <h5 className="mb-0">Cargar archivo commerce_DDMMYYYY.csv</h5>
      </Card.Header>
      <Card.Body>
        <Form.Group className="mb-3">
          <Form.Label>Seleccionar archivo CSV</Form.Label>
          <Form.Control type="file" accept=".csv" onChange={handleFileUpload} />
          <Form.Text className="text-muted">
            El archivo debe contener las columnas: pc_nomcomred, pc_numdoc,
            pc_processdate
          </Form.Text>
        </Form.Group>

        {data && data.length > 0 && (
          <>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6>Vista previa: {fileName}</h6>
              <Button variant="success" onClick={handleSend}>
                <i className="bi bi-cloud-upload me-2"></i> Enviar al Backend
              </Button>
            </div>

            {errors && errors.length > 0 && (
              <Alert variant="warning">
                <div className="d-flex align-items-center mb-2">
                  <i className="bi bi-exclamation-triangle-fill me-2 h5 mb-0"></i>
                  <strong>Se detectaron errores en el archivo, precausión antes de proceder.</strong>
                </div>
                <hr />
                <ul className="mt-2 mb-0" style={{ fontSize: '0.85rem' }}>
                  {errors.slice(0, 10).map((err, i) => (
                    <li key={i}>
                      Fila {err?.row}: {(err?.errors || [])
                        .map((e: any) => e.message)
                        .join(", ")}
                    </li>
                  ))}
                  {errors.length > 10 && (
                    <li className="fw-bold">... y {errors.length - 10} errores más</li>
                  )}
                </ul>
              </Alert>
            )}

            <div className="table-responsive" style={{ maxHeight: "400px" }}>
              <Table striped bordered hover size="sm">
                <thead className="sticky-top bg-light">
                  <tr>
                    <th>#</th>
                    <th>Nombre Comercio</th>
                    <th>Num. Documento</th>
                    <th>Fecha Proceso</th>
                  </tr>
                </thead>
                <tbody>
                  {(data || []).map((row, index) => (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{row?.pc_nomcomred || ""}</td>
                      <td>{row?.pc_numdoc || ""}</td>
                      <td>{row?.pc_processdate || ""}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </>
        )}
      </Card.Body>
    </Card>
  );
};

export default UploadScreen;
