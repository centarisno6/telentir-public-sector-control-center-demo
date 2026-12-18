import { Telentir } from '@silyze/telentir-sdk';

// Initialize Telentir API with environment variables
const telentirApi = new Telentir(process.env.TELENTIR_API_KEY);

export async function getStatus(departmentId: string) {
    return await telentirApi.getStatus(departmentId);
}