import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import MainLayout from '@/components/layout/MainLayout';
import AboutUs from '@/pages/AboutUs';
import ContactUs from '@/pages/ContactUs';
import FAQs from '@/pages/FAQs';
import FinancialSolutions from '@/pages/FinancialSolutions';
import Home from '@/pages/Home';
import NotFound from '@/pages/NotFound';
import Policies from '@/pages/Policies';
import WhyChooseUs from '@/pages/WhyChooseUs';
import { policies } from '@/data/policies';

const PolicyDocument = lazy(() => import('@/pages/PolicyDocument'));

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about-us" element={<AboutUs />} />
        <Route path="financial-solutions" element={<FinancialSolutions />} />
        <Route path="why-choose-us" element={<WhyChooseUs />} />
        <Route path="contact-us" element={<ContactUs />} />
        <Route path="faqs" element={<FAQs />} />
        <Route path="policies" element={<Policies />} />
        {policies.map((p) => (
          <Route key={p.slug} path={p.slug} element={<PolicyDocument slug={p.slug} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
