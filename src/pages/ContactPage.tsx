import React, { useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { ContactDto } from "src/types/dto/ContactDto";
import { ContactCard } from "src/components/ContactCard";
import { Empty } from "src/components/Empty";
import { observer } from "mobx-react-lite";
import { contactsStore } from "src/stores/ContactsStore";

export const ContactPage = observer(() => {
  const { contactId } = useParams<{ contactId: string }>();
  const [contact, setContact] = useState<ContactDto | undefined>(undefined);

  const contactsState = contactsStore.contacts;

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
