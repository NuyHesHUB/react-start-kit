import { type RouteObject as _RouteObject } from 'react-router-dom';

declare global {
    
    type RouteObjectWithPath = Omit<_RouteObject, 'path'> & { path: string };

    type SortType = 'ASC' | 'DESC';

    type YesOrNo = 'Y' | 'N';
    
}

export {};