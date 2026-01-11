import React, { useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import { ContactCard } from "src/components/ContactCard";
import { ContactDto } from "src/types/dto/ContactDto";
import { observer } from "mobx-react-lite";
import { contactsStore } from "src/stores/ContactsStore";
import { favoriteContactsStore } from "src/stores/ContactsFavoriteStore";

export const FavoritListPage = observer(() => {
  const contacts = contactsStore.contacts;
  const favoriteContacts = favoriteContactsStore.favoriteIds;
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
