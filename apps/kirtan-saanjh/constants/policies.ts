export interface PolicySection {
  title: string
  content: string
}

export interface Policy {
  id: string
  label: string
  effectiveDate: string
  sections: PolicySection[]
}

export interface PolicyTabSection {
  title: string
  html: string
}

export interface PolicyTab {
  id: string
  label: string
  effectiveDate: string
  sections: PolicyTabSection[]
}

export function textToHtml(text: string): string {
  const escaped = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
  return escaped.replace(/\n/g, "<br />")
}

export const POLICIES: Policy[] = [
  {
    id: "terms",
    label: "Terms & Conditions",
    effectiveDate: "01 July 2026",
    sections: [
      {
        title: "1. Introduction",
        content:
          "Welcome to Kirtan Saanjh (\u201cwe\u201d, \u201cour\u201d, \u201cus\u201d).\n\nThese Terms & Conditions govern your access to and use of the Kirtan Saanjh website, participation in any Kirtan Saanjh event, ticket purchases, donations, volunteer registrations, program partner applications, sponsorships, artist participation, and any other services offered by Kirtan Saanjh.\n\nBy accessing our website, registering for an event, purchasing tickets, making donations, volunteering, becoming a program partner, performing as an artist, sponsoring an event, or otherwise participating in any Kirtan Saanjh activity, you acknowledge that you have read, understood and agree to be bound by these Terms & Conditions.",
      },
      {
        title: "2. About Kirtan Saanjh",
        content:
          "Kirtan Saanjh is a community-driven initiative dedicated to promoting devotional music, spiritual wellbeing, cultural harmony, community service and charitable impact.\n\nKirtan Saanjh is operated by its organising committee in collaboration with AD Events and other approved partners.\n\nThe official ticketing partner for Kirtan Saanjh is AD Events.",
      },
      {
        title: "3. Acceptance of Terms",
        content:
          "By participating in any Kirtan Saanjh program or using this website, you confirm that:\n\n\u2022 You have read these Terms & Conditions.\n\u2022 You agree to comply with these Terms.\n\u2022 You understand your rights and responsibilities.\n\u2022 You voluntarily participate in all activities associated with Kirtan Saanjh.\n\nIf you do not agree with these Terms, you should not use this website or participate in any Kirtan Saanjh activities.",
      },
      {
        title: "4. Scope",
        content:
          "These Terms & Conditions apply to:\n\n\u2022 Website Visitors\n\u2022 Ticket Holders\n\u2022 Audience Members\n\u2022 Donors\n\u2022 Volunteers\n\u2022 Program Partners\n\u2022 Sponsors\n\u2022 Artists\n\u2022 Musicians\n\u2022 Performers\n\u2022 Speakers\n\u2022 Organising Committee Members\n\u2022 Contractors\n\u2022 Vendors\n\u2022 Service Providers\n\u2022 Media Representatives\n\u2022 Any individual or organisation participating in Kirtan Saanjh programs or events.",
      },
      {
        title: "5. Purpose",
        content:
          "Kirtan Saanjh exists to:\n\n\u2022 Promote devotional music and spiritual wellbeing.\n\u2022 Preserve and celebrate cultural traditions.\n\u2022 Build a peaceful and spiritually enriching community.\n\u2022 Encourage volunteerism and community service.\n\u2022 Support charitable initiatives benefiting underprivileged children.",
      },
      {
        title: "6. Charitable Commitment",
        content:
          "Kirtan Saanjh is committed to supporting underprivileged children through recognised charitable organisations.\n\nOur commitment includes donating:\n\n\u2022 10% of all ticket sale revenue, and\n\u2022 10% of all donations received through the Kirtan Saanjh website\n\nto our nominated charitable foundation supporting children\u2019s:\n\n\u2022 Education\n\u2022 Shelter\n\u2022 Food\n\u2022 Wellbeing\n\u2022 Personal development\n\u2022 Essential living support\n\nThe supported organisation aims to care for children until they become capable of living independently through education, personal development and life skills.\n\nWhere operationally necessary, Kirtan Saanjh reserves the right to nominate another charitable organisation with substantially similar objectives while maintaining this commitment.",
      },
      {
        title: "7. Donations",
        content:
          "All donations made through the Kirtan Saanjh website are voluntary.\n\nUnless required under Australian law:\n\n\u2022 Donations are non-refundable.\n\u2022 Donations do not provide ownership, membership or voting rights within Kirtan Saanjh.\n\u2022 Donations may be used to support current and future Kirtan Saanjh programs, operational expenses, charitable commitments and community initiatives.",
      },
      {
        title: "8. Ticketing",
        content:
          "Event registrations and ticket sales are managed through AD Events.\n\nBy purchasing a ticket, you agree to comply with the ticketing terms applicable to each individual event, including any published refund, cancellation, postponement or ticket transfer policies.\n\nKirtan Saanjh reserves the right to refuse admission where required for safety, security or operational reasons.",
      },
      {
        title: "9. Program Partners, Sponsors & Participants",
        content:
          "Program Partners, Sponsors, Artists, Musicians, Performers, Contractors and all other collaborators agree to:\n\n\u2022 Support the vision and objectives of Kirtan Saanjh.\n\u2022 Maintain respectful and professional conduct.\n\u2022 Follow directions provided by event coordinators.\n\u2022 Protect confidential information obtained through participation.\n\u2022 Comply with applicable laws and venue requirements.\n\nParticipation in Kirtan Saanjh does not create any employment relationship unless expressly agreed in writing.",
      },
      {
        title: "10. Code of Conduct",
        content:
          "To maintain a welcoming, respectful and spiritually uplifting environment, all participants agree to:\n\n\u2022 Respect all individuals regardless of age, gender, ethnicity, religion or background.\n\u2022 Maintain a peaceful atmosphere.\n\u2022 Follow organiser and venue instructions.\n\u2022 Refrain from harassment, discrimination, intimidation or abusive behaviour.\n\u2022 Avoid disruptive conduct that affects the experience of others.\n\u2022 Respect event venues, equipment and facilities.\n\u2022 Cooperate with volunteers and organising committee members.\n\nThe organising committee reserves the right to refuse entry or remove any individual whose behaviour threatens the safety, wellbeing or enjoyment of others.",
      },
      {
        title: "11. Event Changes",
        content:
          "Kirtan Saanjh reserves the right to:\n\n\u2022 Change venues.\n\u2022 Modify event schedules.\n\u2022 Substitute speakers, musicians or performers.\n\u2022 Postpone events.\n\u2022 Cancel events.\n\u2022 Reschedule programs where reasonably necessary.\n\nWhere possible, participants will be notified of significant changes through the contact information provided during registration.",
      },
      {
        title: "12. Intellectual Property",
        content:
          "Unless otherwise agreed in writing, all event-related intellectual property remains the property of Kirtan Saanjh and/or its authorised partners.\n\nThis includes, but is not limited to:\n\n\u2022 Event branding\n\u2022 Logos\n\u2022 Photographs\n\u2022 Videos\n\u2022 Livestreams\n\u2022 Audio recordings\n\u2022 Artwork\n\u2022 Event graphics\n\u2022 Stage design\n\u2022 Promotional materials\n\u2022 Presentations\n\u2022 Publications\n\u2022 Website content\n\nArtists retain ownership of their original creative works; however, by participating in Kirtan Saanjh they grant Kirtan Saanjh and AD Events a perpetual, worldwide, non-exclusive, royalty-free licence to record, reproduce, publish, distribute and promote performances captured during the event for organisational, educational, promotional and archival purposes unless otherwise agreed in writing.",
      },
      {
        title: "13. Website Usage",
        content:
          "Users agree not to:\n\n\u2022 Misuse the website.\n\u2022 Upload malicious software.\n\u2022 Attempt unauthorised access.\n\u2022 Infringe intellectual property rights.\n\u2022 Interfere with the operation or security of the website.\n\u2022 Use the website for unlawful purposes.",
      },
      {
        title: "14. Limitation of Liability",
        content:
          "To the maximum extent permitted by Australian law, Kirtan Saanjh, AD Events, its organisers, volunteers, sponsors, partners and service providers are not liable for any indirect, incidental or consequential loss arising from participation in Kirtan Saanjh programs or use of this website.\n\nNothing in these Terms excludes or limits any rights or guarantees that cannot lawfully be excluded under the Australian Consumer Law.",
      },
      {
        title: "15. Governing Law",
        content:
          "These Terms & Conditions are governed by the laws of New South Wales, Australia.\n\nAny disputes arising from these Terms or participation in Kirtan Saanjh activities shall be subject to the exclusive jurisdiction of the courts of New South Wales.",
      },
      {
        title: "16. Contact Information",
        content:
          "Kirtan Saanjh\n\nWebsite: https://kirtan.adxps.com.au\n\nOfficial Ticketing Partner: AD Events\n\nFor enquiries relating to these Terms & Conditions, event participation, sponsorship, partnerships or general information, please contact the Kirtan Saanjh Management Team through the contact details published on our website.",
      },
      {
        title: "17. Amendments",
        content:
          "Kirtan Saanjh may update these Terms & Conditions from time to time.\n\nThe latest version published on the official website will replace all previous versions and become effective from the date of publication.\n\nContinued use of the website or participation in Kirtan Saanjh activities constitutes acceptance of the updated Terms & Conditions.",
      },
    ],
  },
  {
    id: "privacy",
    label: "Privacy Policy",
    effectiveDate: "01 July 2026",
    sections: [
      {
        title: "1. Introduction",
        content:
          "Kirtan Saanjh (\u201cwe\u201d, \u201cour\u201d, \u201cus\u201d) respects your privacy and is committed to protecting your personal information.\n\nThis Privacy Policy explains how we collect, use, disclose, store and protect your personal information when you visit our website, purchase tickets, make donations, register for events, apply as a volunteer, become a program partner, sponsor an event, perform as an artist, or otherwise interact with Kirtan Saanjh.\n\nThis Privacy Policy has been prepared in accordance with the Privacy Act 1988 (Cth) and the Australian Privacy Principles (APPs).\n\nBy using our website or participating in any Kirtan Saanjh activity, you consent to the collection and handling of your information as described in this Privacy Policy.",
      },
      {
        title: "2. Who We Are",
        content:
          "Kirtan Saanjh is a community-driven initiative dedicated to promoting devotional music, spiritual wellbeing, cultural harmony, community service and charitable impact.\n\nOur official website is:\n\nhttps://kirtan.adxps.com.au\n\nOur official ticketing partner is AD Events.",
      },
      {
        title: "3. Information We Collect",
        content:
          "We only collect personal information that is reasonably necessary for the operation of Kirtan Saanjh.\n\nDepending on your interaction with us, we may collect:\n\nPersonal Information\n\u2022 Full Name\n\u2022 Mobile Number\n\u2022 Email Address\n\u2022 Residential or Postal Address\n\u2022 Date of Birth (where required)\n\u2022 Emergency Contact Details\n\u2022 Volunteer Application Information\n\u2022 Program Partner Information\n\u2022 Sponsor Information\n\u2022 Artist or Musician Information\n\u2022 Contribution Records\n\u2022 Ticket Purchase Records\n\u2022 Participation History\n\nTechnical Information\nWhen you visit our website, we may automatically collect:\n\n\u2022 IP Address\n\u2022 Browser Type\n\u2022 Device Information\n\u2022 Operating System\n\u2022 Website Usage Statistics\n\u2022 Pages Visited\n\u2022 Date and Time of Access\n\u2022 Cookies and Similar Technologies",
      },
      {
        title: "4. How We Collect Information",
        content:
          "We may collect your information when you:\n\n\u2022 Purchase event tickets.\n\u2022 Register for Kirtan Saanjh programs.\n\u2022 Submit a volunteer application.\n\u2022 Apply as a program partner.\n\u2022 Make a contribution.\n\u2022 Subscribe to newsletters.\n\u2022 Contact us through our website.\n\u2022 Complete online forms.\n\u2022 Participate in surveys.\n\u2022 Interact with our social media pages.\n\u2022 Attend Kirtan Saanjh events.",
      },
      {
        title: "5. Why We Collect Your Information",
        content:
          "We collect personal information for purposes including:\n\n\u2022 Event registration and administration.\n\u2022 Ticket management.\n\u2022 Volunteer recruitment and coordination.\n\u2022 Program partner management.\n\u2022 Sponsor management.\n\u2022 Artist and performer coordination.\n\u2022 Contribution processing.\n\u2022 Customer support.\n\u2022 Responding to enquiries.\n\u2022 Event communication.\n\u2022 Emergency contact where required.\n\u2022 Security and fraud prevention.\n\u2022 Website improvement.\n\u2022 Legal and regulatory compliance.\n\u2022 Charitable reporting.\n\u2022 Internal administration.",
      },
      {
        title: "6. Communications",
        content:
          "By providing your contact information, you agree that Kirtan Saanjh may contact you regarding:\n\n\u2022 Event registrations.\n\u2022 Ticket confirmations.\n\u2022 Event reminders.\n\u2022 Volunteer opportunities.\n\u2022 Partnership opportunities.\n\u2022 Future Kirtan Saanjh programs.\n\u2022 Community announcements.\n\u2022 Charity updates.\n\u2022 Newsletters.\n\u2022 Promotional campaigns.\n\u2022 Important operational updates.\n\nYou may unsubscribe from marketing communications at any time by using the unsubscribe link provided or by contacting us directly.\n\nOperational communications relating to your registrations or participation may still be sent where necessary.",
      },
      {
        title: "7. Sharing Your Information",
        content:
          "Kirtan Saanjh respects your privacy.\n\nWe do not sell, rent or trade your personal information to third parties.\n\nHowever, your information may be shared where reasonably necessary with trusted organisations involved in delivering our services, including:\n\n\u2022 AD Events (Official Ticketing Partner)\n\u2022 Website Hosting Providers\n\u2022 Payment Processing Providers\n\u2022 Email Communication Platforms\n\u2022 Technology Service Providers\n\u2022 Government Authorities where legally required\n\u2022 Professional advisers where required by law\n\nInformation will only be shared where necessary to operate Kirtan Saanjh or comply with legal obligations.",
      },
      {
        title: "8. Donations",
        content:
          "Where you make a contribution through our website, we may collect information necessary to process your contribution.\n\nDonation records may be maintained for:\n\n\u2022 Accounting purposes\n\u2022 Financial reporting\n\u2022 Compliance requirements\n\u2022 Internal auditing\n\u2022 Charitable reporting\n\nAs outlined in our Terms & Conditions:\n\n10% of ticket sale revenue, and\n10% of donations received through our website\nwill be contributed to our nominated charitable foundation supporting underprivileged children.",
      },
      {
        title: "9. Cookies",
        content:
          "Our website may use cookies and similar technologies to:\n\n\u2022 Improve website performance.\n\u2022 Remember user preferences.\n\u2022 Understand website traffic.\n\u2022 Analyse visitor behaviour.\n\u2022 Improve user experience.\n\nYou may disable cookies through your browser settings; however, some website features may not function correctly.",
      },
      {
        title: "10. Data Security",
        content:
          "Kirtan Saanjh takes reasonable steps to protect your personal information from:\n\n\u2022 Unauthorised access.\n\u2022 Loss.\n\u2022 Misuse.\n\u2022 Interference.\n\u2022 Modification.\n\u2022 Disclosure.\n\nWhile we implement appropriate security measures, no online system can guarantee absolute security.",
      },
      {
        title: "11. Data Retention",
        content:
          "We retain personal information only for as long as reasonably necessary to:\n\n\u2022 Provide our services.\n\u2022 Meet legal obligations.\n\u2022 Resolve disputes.\n\u2022 Maintain organisational records.\n\u2022 Support charitable and financial reporting.\n\nWhen information is no longer required, we will take reasonable steps to securely destroy or de-identify it where appropriate.",
      },
      {
        title: "12. Access and Correction",
        content:
          "You may request access to the personal information we hold about you.\n\nIf you believe any information is inaccurate, incomplete or out of date, you may request that it be corrected.\n\nReasonable requests will be handled in accordance with applicable Australian privacy laws.",
      },
      {
        title: "13. Third-Party Websites",
        content:
          "Our website may contain links to external websites operated by third parties.\n\nKirtan Saanjh is not responsible for the privacy practices or content of external websites.\n\nUsers should review the privacy policies of those websites independently.",
      },
      {
        title: "14. Children\u2019s Privacy",
        content:
          "Where personal information relating to minors is collected, it will generally be provided by or with the consent of a parent or legal guardian where required by law.\n\nKirtan Saanjh takes reasonable care when handling information relating to children and families participating in our events.",
      },
      {
        title: "15. Changes to This Privacy Policy",
        content:
          "Kirtan Saanjh may update this Privacy Policy from time to time to reflect changes in our practices or legal obligations.\n\nThe latest version published on our website will replace all previous versions and will become effective from the date of publication.\n\nYour continued use of our website or participation in our activities constitutes acceptance of the updated Privacy Policy.",
      },
      {
        title: "16. Contact Us",
        content:
          "If you have any questions regarding this Privacy Policy, your personal information, or wish to request access, correction or removal of your personal information, please contact:\n\nKirtan Saanjh Management Team\n\nWebsite: https://kirtan.adxps.com.au\n\nOfficial Ticketing Partner: AD Events\n\nAll privacy-related enquiries will be handled confidentially and in accordance with applicable Australian privacy legislation.",
      },
    ],
  },
  {
    id: "volunteer-agreement",
    label: "Volunteer Agreement",
    effectiveDate: "01 July 2026",
    sections: [
      {
        title: "1. Introduction",
        content:
          "Volunteers are the heart of Kirtan Saanjh.\n\nKirtan Saanjh is a community-driven initiative dedicated to promoting devotional music, spiritual wellbeing, cultural harmony, community service and charitable impact.\n\nOur volunteers play an essential role in creating a welcoming, peaceful and spiritually enriching environment for every participant. Their time, dedication and commitment help us deliver meaningful programs while supporting our charitable mission and community initiatives.\n\nThis Volunteer Agreement & Code of Conduct outlines the expectations, responsibilities and standards that apply to all volunteers participating in Kirtan Saanjh programs and activities.\n\nBy applying to become a volunteer or participating in any volunteer activity, you confirm that you have read, understood and agree to comply with this Agreement.",
      },
      {
        title: "2. Volunteer Eligibility",
        content:
          "To volunteer, applicants should:\n\n\u2022 Have attended at least one Kirtan Saanjh program as a participant.\n\u2022 Agree with the vision and values of Kirtan Saanjh.\n\u2022 Complete any volunteer orientation or training requested by the organising committee.\n\nPrevious volunteer experience with community organisations, charities or events is appreciated but is not mandatory.\n\nAcceptance as a volunteer remains at the discretion of the Kirtan Saanjh Management Team.",
      },
      {
        title: "3. Nature of Volunteering",
        content:
          "Volunteering is entirely voluntary.\n\nVolunteers acknowledge that:\n\n\u2022 They are volunteering by their own choice.\n\u2022 They are not employees of Kirtan Saanjh.\n\u2022 Volunteering does not create an employment relationship.\n\u2022 No wages, salary, superannuation, leave or employment benefits are payable.\n\u2022 Volunteer duties may change according to operational needs.\n\u2022 Volunteer appointments may begin or end at the discretion of the organising committee.",
      },
      {
        title: "4. Volunteer Responsibilities",
        content:
          "Volunteers agree to:\n\n\u2022 Act respectfully at all times.\n\u2022 Follow directions from volunteer coordinators and organisers.\n\u2022 Maintain confidentiality where required.\n\u2022 Treat participants fairly and with kindness.\n\u2022 Represent Kirtan Saanjh positively.\n\u2022 Maintain professional and respectful conduct.\n\u2022 Avoid disruptive, abusive or inappropriate behaviour.\n\u2022 Report safety concerns promptly.\n\u2022 Support fellow volunteers and organisers in creating a peaceful and spiritually uplifting environment.",
      },
    ],
  },
  {
    id: "media-consent",
    label: "Media Consent",
    effectiveDate: "01 July 2026",
    sections: [
      {
        title: "1. Introduction",
        content:
          "Welcome to Kirtan Saanjh.\n\nKirtan Saanjh is a community-driven initiative dedicated to promoting devotional music, spiritual wellbeing, cultural harmony, community service, and charitable impact.\n\nOur events bring together artists, musicians, volunteers, partners, sponsors, families and community members to create meaningful spiritual and cultural experiences.\n\nAs part of documenting, promoting and preserving these experiences, Kirtan Saanjh may capture photographs, videos, audio recordings and other forms of media during our programs and activities.\n\nThis Media Consent & Photography Policy explains how such media may be collected, used, stored and shared.\n\nBy attending, participating in, volunteering for, performing at, sponsoring, partnering with, or otherwise engaging with any Kirtan Saanjh activity, you acknowledge and agree to the terms outlined in this policy.",
      },
      {
        title: "2. Photography, Video and Audio Recording",
        content:
          "Kirtan Saanjh events may be photographed, filmed and recorded by authorised representatives, photographers, videographers, media partners, sponsors or event team members.\n\nMedia captured may include:\n\u2022 Photography\n\u2022 Video recordings\n\u2022 Audio recordings\n\u2022 Livestreams\n\u2022 Interviews\n\u2022 Event highlights\n\u2022 Behind-the-scenes content\n\u2022 Audience participation moments\n\u2022 Artist performances\n\u2022 Volunteer activities\n\u2022 Community interactions\n\nBy attending any Kirtan Saanjh event, participants acknowledge that recording may take place during the event.",
      },
      {
        title: "3. Consent for Use of Media",
        content:
          "By attending or participating in a Kirtan Saanjh event, you provide consent for Kirtan Saanjh and its authorised partners to capture and use your:\n\n\u2022 Image\n\u2022 Voice\n\u2022 Name (where applicable)\n\u2022 Likeness\n\u2022 Participation in event activities\n\nfor legitimate organisational purposes.\n\nThis consent applies to media captured during:\n\n\u2022 Public events\n\u2022 Community programs\n\u2022 Volunteer activities\n\u2022 Promotional activities\n\u2022 Artist performances\n\u2022 Partner and sponsor activities",
      },
      {
        title: "4. How We Use Media",
        content:
          "Captured media may be used for:\n\n\u2022 Kirtan Saanjh website\n\u2022 Social media platforms including Facebook, Instagram, TikTok, YouTube and other digital platforms\n\u2022 Event promotion\n\u2022 Future program announcements\n\u2022 Promotional campaigns\n\u2022 Community awareness activities\n\u2022 Sponsor presentations\n\u2022 Partnership materials\n\u2022 Printed publications\n\u2022 Documentaries\n\u2022 Newsletters\n\u2022 Event highlights\n\u2022 Organisational archives\n\nNo royalty, payment or compensation will be payable to individuals for the use of such media unless separately agreed in writing.",
      },
      {
        title: "5. Audience Consent",
        content:
          "Kirtan Saanjh events are community gatherings where photography and recording may occur.\n\nBy purchasing a ticket, entering the event venue, volunteering, performing, or participating in any activity, attendees acknowledge and agree that they may appear in:\n\n\u2022 Crowd photographs\n\u2022 Event videos\n\u2022 Background footage\n\u2022 Group recordings\n\u2022 Promotional materials\n\nAs events involve public participation, it may not always be possible to avoid incidental capture of individuals in wider event footage.",
      },
      {
        title: "6. Media Opt-Out Procedure",
        content:
          "Kirtan Saanjh respects individual preferences regarding identifiable media use.\n\nIf you do not wish your identifiable image, video or recording to be used for promotional purposes, you should notify the Kirtan Saanjh Management Team.\n\nRequests should include:\n\n\u2022 Full name\n\u2022 Contact number\n\u2022 Email address (if available)\n\u2022 A recent photograph or sufficient details to identify the individual in event media\n\u2022 Description of the relevant media (if applicable)\n\nUpon receiving a reasonable request, Kirtan Saanjh will make reasonable efforts to avoid using identifiable images of that individual in future promotional materials.",
      },
      {
        title: "7. Limitations of Media Removal Requests",
        content:
          "Media removal requests may not apply where:\n\n\u2022 The individual appears incidentally in crowd photographs or general event footage\n\u2022 The content has already been published or distributed\n\u2022 Removal is not reasonably practicable\n\u2022 The media is required for legal, historical, archival or reporting purposes\n\nKirtan Saanjh will assess each request reasonably and in good faith.",
      },
      {
        title: "8. Artists, Musicians and Performers",
        content:
          "Artists, musicians, speakers and performers participating in Kirtan Saanjh acknowledge that their performances may be recorded.\n\nBy participating, artists and performers grant Kirtan Saanjh and AD Events a worldwide, non-exclusive, royalty-free licence to:\n\n\u2022 Record performances\n\u2022 Reproduce recordings\n\u2022 Publish content\n\u2022 Distribute promotional material\n\u2022 Share performance highlights\n\u2022 Use recordings for organisational, educational, promotional and archival purposes\n\nunless otherwise agreed in writing.\n\nArtists retain ownership of their original creative works unless separately agreed.",
      },
      {
        title: "9. Volunteer Media Consent",
        content:
          "Volunteers are an important part of Kirtan Saanjh and may appear in event-related media.\n\nBy volunteering, individuals consent to the use of their:\n\n\u2022 Photographs\n\u2022 Videos\n\u2022 Interviews\n\u2022 Event participation footage\n\u2022 Behind-the-scenes content\n\nfor:\n\n\u2022 Volunteer recognition\n\u2022 Event promotion\n\u2022 Community engagement\n\u2022 Future program marketing\n\u2022 Organisational communication\n\nVolunteers may request consideration under the Media Opt-Out Procedure outlined in this policy.",
      },
      {
        title: "10. Intellectual Property",
        content:
          "Unless otherwise agreed in writing, all event-related media and materials created by or on behalf of Kirtan Saanjh remain the property of Kirtan Saanjh and/or its authorised partners.\n\nThis includes:\n\n\u2022 Photographs\n\u2022 Videos\n\u2022 Audio recordings\n\u2022 Livestream recordings\n\u2022 Event graphics\n\u2022 Promotional materials\n\u2022 Artwork\n\u2022 Presentations\n\u2022 Publications\n\u2022 Documentary content\n\nUnauthorised copying, reproduction, distribution or commercial use of Kirtan Saanjh media is not permitted.",
      },
      {
        title: "11. Sponsor and Partner Usage",
        content:
          "Kirtan Saanjh may provide approved event media to sponsors, partners and affiliated organisations for purposes directly connected with:\n\n\u2022 Event promotion\n\u2022 Partnership recognition\n\u2022 Community engagement\n\u2022 Sponsorship reporting\n\u2022 Marketing activities related to the event\n\nAny third-party use should align with the values and objectives of Kirtan Saanjh.",
      },
      {
        title: "12. Children and Minors",
        content:
          "Kirtan Saanjh is committed to protecting the privacy and wellbeing of children participating in our events.\n\nWhere children under the age of 18 are featured as identifiable subjects in promotional content, appropriate consent from a parent or legal guardian should be obtained where required.\n\nParents or guardians may request review or removal of identifiable images of children by contacting the Kirtan Saanjh Management Team.",
      },
      {
        title: "13. Privacy and Personal Information",
        content:
          "Any personal information collected in relation to media consent requests will be handled in accordance with the Kirtan Saanjh Privacy Policy and the Privacy Act 1988 (Cth).\n\nInformation will only be collected, used and stored where reasonably necessary to manage media requests and organisational obligations.",
      },
      {
        title: "14. Third-Party Media",
        content:
          "Some event media may be captured by:\n\n\u2022 Sponsors\n\u2022 Event partners\n\u2022 Photographers\n\u2022 Videographers\n\u2022 Media representatives\n\u2022 Community organisations\n\nKirtan Saanjh is not responsible for independent use of media by third parties outside its direct control.\n\nApproved partners and representatives are expected to respect applicable privacy and consent obligations.",
      },
      {
        title: "15. No Guarantee of Complete Removal",
        content:
          "Due to the nature of digital media, social platforms and previously distributed content, Kirtan Saanjh cannot guarantee complete removal of all copies of published content.\n\nHowever, we will make reasonable efforts to address legitimate concerns and requests.",
      },
      {
        title: "16. Acceptance of this Policy",
        content:
          "By attending, participating in, volunteering for, performing at, sponsoring, partnering with, or supporting Kirtan Saanjh, you acknowledge that:\n\n\u2022 You understand photography and recording may occur.\n\u2022 You consent to the reasonable use of event media as described in this policy.\n\u2022 You understand your rights regarding media opt-out requests.\n\u2022 You agree to support the documentation and promotion of Kirtan Saanjh community initiatives.",
      },
      {
        title: "17. Contact",
        content:
          "Kirtan Saanjh Management Team\n\nWebsite: https://kirtan.adxps.com.au\n\nOfficial Ticketing Partner: AD Events\n\nFor questions regarding media usage, consent requests or removal requests, please contact the Kirtan Saanjh Management Team through the official website.\n\nThank you for supporting Kirtan Saanjh and helping us preserve devotional music, cultural harmony, community spirit and charitable service for future generations.",
      },
    ],
  },
]
