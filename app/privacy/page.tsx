import { LegalPage } from '@/components/layout/legal-page';

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" intro="This policy explains the information Droptop uses to operate accounts, client galleries, and subscriptions." sections={[
    { title: 'Information we collect', body: 'We process account details, authentication records, billing and subscription records, uploaded media and metadata, usage activity, device information, and support communications.' },
    { title: 'How information is used', body: 'Information is used to authenticate users, provide and secure galleries, process verified payments, enforce storage limits, communicate service events, prevent abuse, and improve reliability.' },
    { title: 'Service providers', body: 'Droptop uses infrastructure, storage, authentication, email, analytics, and payment providers only as needed to operate the service. Payment details are processed by the payment provider and are not stored as raw card credentials by Droptop.' },
    { title: 'Sharing and retention', body: 'Information is shared only for service delivery, legal compliance, security, or with your direction. Records are retained only as long as needed for those purposes and applicable obligations.' },
    { title: 'Your choices', body: 'You may update account information, manage gallery sharing, change subscription settings, and request help with access or deletion through your account support channel.' },
  ]}/>;
}
