import axios from "axios";
import { msalInstance } from "./authConfig";
import { getIdToken } from "./graph";

const BUCKET_URL = import.meta.env.VITE_OCI_BUCKET;
const BASE_URL = import.meta.env.VITE_BACKEND_URL;

const ERRO_ARQUIVO_DUPLICADO = "Já existe um arquivo com este nome, favor renomear o arquivo e enviar novamente";

async function getAuthHeaders() {
    const idToken = await getIdToken(msalInstance, msalInstance.getAllAccounts());
    return { headers: { Authorization: `Bearer ${idToken}` } };
}

function fileExists(fileName) {
    return axios.head(`${BUCKET_URL}${fileName}`);
}

function uploadFile(file, fileName) {
    return axios.put(`${BUCKET_URL}${fileName}`, file, {
        headers: {
            "Content-Type": file.type || "application/octet-stream",
        },
    });
}

function getFileUrl(fileName) {
    return `${BUCKET_URL}${fileName}`;
}

async function buscarArquivosCloud(body){
    return axios.post(`${BASE_URL}/arquivos-cloud/buscar`, body, await getAuthHeaders())
}

async function buscarArquivosCloudPorGrupo(grupo, body){
    return axios.post(`${BASE_URL}/arquivos-cloud/buscar/grupo/${grupo}`, body, await getAuthHeaders())
}

async function criarArquivoCloud(body){
    return axios.post(`${BASE_URL}/arquivos-cloud/criar`, body, await getAuthHeaders())
}

async function editarArquivoCloud(id, body){
    return axios.post(`${BASE_URL}/arquivos-cloud/editar/${id}`, body, await getAuthHeaders())
}

async function deletarArquivoCloud(id, body){
    const authHeaders = await getAuthHeaders();
    return axios.delete(`${BASE_URL}/arquivos-cloud/deletar/${id}`, {
        ...authHeaders,
        data: body
    })
}

async function buscarComunicadosTodos(body){
    return axios.post(`${BASE_URL}/comunicados/todos`, body, await getAuthHeaders())
}

const apiServiceBucket = { uploadFile, fileExists, getFileUrl, buscarArquivosCloud, buscarArquivosCloudPorGrupo, criarArquivoCloud, editarArquivoCloud, deletarArquivoCloud, buscarComunicadosTodos, ERRO_ARQUIVO_DUPLICADO };

export default apiServiceBucket;
