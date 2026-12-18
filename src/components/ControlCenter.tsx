import React from 'react';
import { getStatus } from '../telentirIntegration';

const ControlCenter: React.FC = () => {
    const [status, setStatus] = React.useState(null);

    const fetchStatus = async () => {
        const result = await getStatus('DepartmentId'); // replace DepartmentId with actual ID
        setStatus(result);
    };

    return (
        <div>
            <h1>Public Sector Control Center</h1>
            <button onClick={fetchStatus}>Get Status</button>
            <div>{status}</div>
        </div>
    );
};

export default ControlCenter;