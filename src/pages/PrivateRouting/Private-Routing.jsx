import { useSelector } from 'react-redux';
import { useLocation, Navigate } from 'react-router-dom';
import { selectUserRole } from '../../selectors';

export const PrivateRouting = ({ children, requiredRoles = [] }) => {
    const roleId = useSelector(selectUserRole);
    const location = useLocation();

    if (requiredRoles.length > 0 && !requiredRoles.includes(roleId)) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }
    return children;
};
