import { Route, Routes } from 'react-router-dom';
import { Layout } from '@presentation/components/layout/Layout';
import { HomePage } from '@presentation/pages/HomePage';
import { NotFoundPage } from '@presentation/pages/NotFoundPage';
import { ProjectPage } from '@presentation/pages/ProjectPage';
import { ResumePage } from '@presentation/pages/ResumePage';
import { WorkPage } from '@presentation/pages/WorkPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="work" element={<WorkPage />} />
        <Route path="work/:slug" element={<ProjectPage />} />
        <Route path="resume" element={<ResumePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
