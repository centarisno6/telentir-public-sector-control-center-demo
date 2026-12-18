import { getStatus } from '../telentirIntegration';

jest.mock('@silyze/telentir-sdk');

test('fetches status', async () => {
    const mockGetStatus = jest.fn().mockResolvedValue('status');
    const result = await getStatus('DepartmentId');
    expect(mockGetStatus).toHaveBeenCalledWith('DepartmentId');
    expect(result).toBe('status');
});