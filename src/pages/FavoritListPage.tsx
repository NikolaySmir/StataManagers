import React, { memo, useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import { ContactCard } from "src/components/ContactCard";
import { ContactDto } from "src/types/dto/ContactDto";
import { useSelector } from "react-redux";
import { RootState } from "src/redux/store";

export const FavoritListPage = memo(() => {
  const contacts = useSelector(
    (state: RootState) => state.contactsState.contacts
  );
  const favoriteContacts = useSelector(
    (state: RootState) => state.favoriteContactsState.favoriteContacts
  );
  const [filteredContacts, setFilteredContacts] = useState<ContactDto[]>([]);

  useEffect(() => {
    if (contacts && favoriteContacts) {
      const filtered = contacts.filter(({ id }) =>
        favoriteContacts.includes(id)
      );
      setFilteredContacts(filtered);
    } else {
      setFilteredContacts([]);
    }
  }, [contacts, favoriteContacts]);

  return (
    <Row xxl={4} className="g-4">
      {filteredContacts.map((contact) => (
        <Col key={contact.id}>
          <ContactCard contact={contact} withLink />
        </Col>
      ))}
    </Row>
  );
});
