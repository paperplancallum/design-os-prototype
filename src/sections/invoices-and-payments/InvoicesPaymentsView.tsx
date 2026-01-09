import data from '@/../product/sections/invoices-and-payments/data.json'
import { InvoicesPaymentsView } from './components/InvoicesPaymentsView'
import type { Invoice, InvoiceTypeOption, FinancialSummary, PaymentWithInvoice, PaymentMethodOption, Brand, PaymentTermsTemplate } from '@/../product/sections/invoices-and-payments/types'

export default function InvoicesPaymentsViewPreview() {
  const brands = (data.brands ?? []) as Brand[]
  const paymentTermsTemplates = (data.paymentTermsTemplates ?? []) as PaymentTermsTemplate[]

  return (
    <InvoicesPaymentsView
      invoices={data.invoices as Invoice[]}
      payments={data.payments as PaymentWithInvoice[]}
      invoiceTypes={data.invoiceTypes as InvoiceTypeOption[]}
      paymentMethods={data.paymentMethods as PaymentMethodOption[]}
      paymentTermsTemplates={paymentTermsTemplates}
      brands={brands}
      summary={data.summary as FinancialSummary}
      onRecordPayment={(invoiceId, payment) => console.log('Record payment for:', invoiceId, payment)}
      onViewLinkedEntity={(type, id) => console.log('View linked entity:', type, id)}
    />
  )
}
