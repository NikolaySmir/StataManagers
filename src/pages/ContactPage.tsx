import React, { memo, useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "src/redux/store";
import { ContactDto } from "src/types/dto/ContactDto";
import { ContactCard } from "src/components/ContactCard";
import { Empty } from "src/components/Empty";

export const ContactPage = memo(() => {
  const { contactId } = useParams<{ contactId: string }>();
  const [contact, setContact] = useState<ContactDto | undefined>(undefined);

  const contactsState = useSelector(
    (state: RootState) => state.contactsState.contacts
  );

  useEffect(() => {
    if (contactsState && contactId) {
      const foundContact = contactsState.find(({ id }) => id === contactId);
      setContact(foundContact);
    }
  }, [contactsState, contactId]);

  return (
    <Row xxl={3}>
      <Col className={"mx-auto"}>
        {contact ? <ContactCard contact={contact} /> : <Empty />}
      </Col>
    </Row>
  );
});
