import React, { memo } from "react";
import { Row, Col } from "react-bootstrap";
import { ContactCard } from "src/components/ContactCard";
import { FilterForm, FilterFormValues } from "src/components/FilterForm";
import { ContactDto } from "src/types/dto/ContactDto";
import { useSelector } from "react-redux";
import { RootState } from "src/redux/store";
import { Contact } from "src/types/data";

export const ContactListPage = memo(() => {
  const contacts = useSelector((state: RootState) => state.contacts);
  const groupContacts = useSelector((state: RootState) => state.groupContacts);

  const [filteredContacts, setFilteredContacts] = React.useState<ContactDto[]>(
    []
  );

  React.useEffect(() => {
    setFilteredContacts(contacts);
  }, [contacts]);

  const onSubmit = (fv: Partial<FilterFormValues>) => {
    const newFiltered = contacts.filter((contact: Contact) => {
      if (fv.name && !contact.name.includes(fv.name)) return false;
      return true;
    });
    setFilteredContacts(newFiltered);
  };

  return (
    <Row xxl={1}>
      <Col className="mb-3">
        <FilterForm
          groupContactsList={groupContacts}
          initialValues={{}}
          onSubmit={onSubmit}
        />
      </Col>
      <Col>
        <Row xxl={4} className="g-4">
          {filteredContacts.map((contact) => (
            <Col key={contact.id}>
              <ContactCard contact={contact} withLink />
            </Col>
          ))}
        </Row>
      </Col>
    </Row>
  );
});
