import { LegalPage } from '@/components/layout/legal-page';

export default function TermsPage() {
  return <LegalPage title="Terms of Service" intro="These terms govern your use of Droptop’s client gallery, storage, sharing, and subscription services." sections={[
    { title: 'Your account', body: 'You are responsible for accurate account information, safeguarding your credentials, and activity performed through your account.' },
    { title: 'Your content', body: 'You retain ownership of uploaded content and confirm that you have the rights needed to store and share it. You grant Droptop the limited permission needed to host, process, display, and deliver that content.' },
    { title: 'Subscriptions and payments', body: 'Paid plans renew according to the terms shown at checkout. Prices, currency, storage allocation, renewal status, and payment history are recorded against the subscription. Access to paid benefits begins only after payment verification.' },
    { title: 'Acceptable use', body: 'You may not use Droptop to violate law, infringe rights, distribute harmful material, interfere with the service, or access another user’s data without authorization.' },
    { title: 'Service changes', body: 'We may improve, secure, or discontinue features. Where practical, material changes affecting paid service will be communicated in advance.' },
  ]}/>;
}
