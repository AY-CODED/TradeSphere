const legalPages = {
  privacy: {
    title: 'Privacy Policy',
    intro: 'This policy explains how KuroMart collects, uses, and protects information when you use our marketplace.',
    sections: [
      {
        title: 'Information we collect',
        body: 'We collect account details, order information, delivery information, and messages you send to support. We also collect basic technical information needed to keep the marketplace secure and working.',
      },
      {
        title: 'How we use information',
        body: 'We use your information to provide the marketplace, process orders, arrange delivery, prevent fraud, respond to support requests, and improve the service.',
      },
      {
        title: 'Sharing',
        body: 'We share information with sellers and delivery providers only when needed to fulfil an order. We may also share information when required by law or to protect KuroMart and its users.',
      },
      {
        title: 'Your choices',
        body: 'You can review and update your account information, request a copy of your data, or ask us to delete your account by contacting support.',
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    intro: 'These terms govern your use of KuroMart and the purchase or sale of products through the marketplace.',
    sections: [
      {
        title: 'Using KuroMart',
        body: 'You must provide accurate account information and use the marketplace lawfully. You are responsible for activity performed through your account.',
      },
      {
        title: 'Listings and orders',
        body: 'Sellers are responsible for accurate listings, stock, pricing, and fulfilment. A purchase is accepted when KuroMart confirms the order.',
      },
      {
        title: 'Payments and delivery',
        body: 'Prices are shown in Canadian dollars. Delivery fees and applicable taxes are displayed before checkout. Sellers must provide the packing proof required for an order.',
      },
      {
        title: 'Conduct and changes',
        body: 'You may not misuse the marketplace, submit false claims, or interfere with other users. We may update these terms as the service changes.',
      },
    ],
  },
  buyerProtection: {
    title: 'Buyer Protection',
    intro: 'KuroMart buyer protection is designed around clear evidence and a simple handoff.',
    sections: [
      {
        title: 'Photo proof before delivery',
        body: 'Sellers provide photo or video proof showing the item and packaging before the order leaves for delivery.',
      },
      {
        title: 'Open the box before you pay',
        body: 'Check the package and item when it arrives. If the contents do not match the proof or listing, do not accept the order and contact support immediately.',
      },
      {
        title: 'Reporting a problem',
        body: 'Contact support with your order number, photos, and a clear description of the issue. KuroMart will review the evidence and help determine the next step.',
      },
      {
        title: 'What is not covered',
        body: 'Buyer protection does not cover damage caused after acceptance, incorrect details entered by the buyer, or issues outside the seller’s control.',
      },
    ],
  },
  returns: {
    title: 'Returns',
    intro: 'Please check your order at delivery and contact support promptly if something is wrong.',
    sections: [
      {
        title: 'Return window',
        body: 'Contact support within 14 days of delivery for an item that is damaged, defective, or materially different from its listing.',
      },
      {
        title: 'Return requirements',
        body: 'Keep the item, packaging, and proof of purchase. Items must be unused and in their original condition unless the issue was caused by damage or a defect.',
      },
      {
        title: 'Approval and refund',
        body: 'Support will approve a return, provide instructions, and confirm when a refund is issued. Original delivery fees may not be refundable.',
      },
      {
        title: 'Non-returnable items',
        body: 'Personal-use items, perishables, custom products, and items marked final sale may not be returned unless they arrive damaged or defective.',
      },
    ],
  },
};

const LegalPage = ({ page }) => {
  const content = legalPages[page];

  if (!content) {
    return null;
  }

  return (
    <main className="min-h-[70vh] bg-[#f6f8fc] px-4 py-12 md:px-6 md:py-16">
      <article className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-green-700">KuroMart Legal</p>
        <h1 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">{content.title}</h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">{content.intro}</p>
        <div className="mt-8 space-y-8">
          {content.sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-bold text-slate-900">{section.title}</h2>
              <p className="mt-2 leading-relaxed text-slate-600">{section.body}</p>
            </section>
          ))}
        </div>
        <p className="mt-10 border-t border-slate-200 pt-5 text-sm text-slate-500">
          Questions? Contact <a href="mailto:support@kuromart.ca" className="font-semibold text-green-700 hover:underline">support@kuromart.ca</a>.
        </p>
      </article>
    </main>
  );
};

export default LegalPage;
