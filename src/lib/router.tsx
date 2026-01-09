import { createBrowserRouter } from 'react-router-dom'
import { ProductPage } from '@/components/ProductPage'
import { DataModelPage } from '@/components/DataModelPage'
import { DesignPage } from '@/components/DesignPage'
import { SectionsPage } from '@/components/SectionsPage'
import { SectionPage } from '@/components/SectionPage'
import { ScreenDesignPage, ScreenDesignFullscreen } from '@/components/ScreenDesignPage'
import { ShellDesignPage, ShellDesignFullscreen } from '@/components/ShellDesignPage'
import { ExportPage } from '@/components/ExportPage'
import { AppPreview } from '@/components/AppPreview'
import SupplierInvoiceFormPreview from '@/sections/supplier-invoices/SupplierInvoiceFormPreview'
import TransferDocumentFormPreview from '@/sections/transfers/TransferDocumentFormPreview'
import ShippingInvoiceFormPreview from '@/sections/transfers/ShippingInvoiceFormPreview'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppPreview />,
  },
  {
    path: '/config',
    element: <ProductPage />,
  },
  {
    path: '/preview',
    element: <AppPreview />,
  },
  {
    path: '/data-model',
    element: <DataModelPage />,
  },
  {
    path: '/design',
    element: <DesignPage />,
  },
  {
    path: '/sections',
    element: <SectionsPage />,
  },
  {
    path: '/sections/:sectionId',
    element: <SectionPage />,
  },
  {
    path: '/sections/:sectionId/screen-designs/:screenDesignName',
    element: <ScreenDesignPage />,
  },
  {
    path: '/sections/:sectionId/screen-designs/:screenDesignName/fullscreen',
    element: <ScreenDesignFullscreen />,
  },
  {
    path: '/shell/design',
    element: <ShellDesignPage />,
  },
  {
    path: '/shell/design/fullscreen',
    element: <ShellDesignFullscreen />,
  },
  {
    path: '/export',
    element: <ExportPage />,
  },
  // Magic Link Form Previews (external-facing forms)
  {
    path: '/magic-link/supplier-invoice',
    element: <SupplierInvoiceFormPreview />,
  },
  {
    path: '/magic-link/transfer-documents',
    element: <TransferDocumentFormPreview />,
  },
  {
    path: '/magic-link/shipping-invoice',
    element: <ShippingInvoiceFormPreview />,
  },
])
