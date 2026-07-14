import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export const submitResponse = async (file, question, candidateName, candidateEmail) => {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('question', question)
    formData.append('candidate_name', candidateName)
    formData.append('candidate_email', candidateEmail)
    const response = await axios.post(`${API_URL}/api/submit`, formData)
    return response.data
}

export const getSubmissions = async () => {
    const response = await axios.get(`${API_URL}/api/submissions`)
    return response.data
}