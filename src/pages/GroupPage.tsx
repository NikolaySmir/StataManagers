import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Col, Row } from "react-bootstrap";
import { ContactDto } from "src/types/dto/ContactDto";
import { GroupContactsDto } from "src/types/dto/GroupContactsDto";
import { GroupContactsCard } from "src/components/GroupContactsCard";
import { ContactCard } from "src/components/ContactCard";
import { Empty } from "src/components/Empty";
import { observer } from "mobx-react-lite";
import { contactsStore } from "src/stores/ContactsStore";
import { contactsGroupStore } from "src/stores/ContactsGroupStore";

export const GroupPage = observer(() => {
  const { groupId } = useParams<{ groupId: string }>();

  const contacts = contactsStore.contacts;
  const groups = contactsGroupStore.contactsGroup;
  const [contactsInGroup, setContactsInGroup] = useState<ContactDto[]>([]);
  const [groupContacts, setGroupContacts] = useState<
    GroupContactsDto | undefined
  >(undefined);

  useEffect(() => {
    const findGroup = groups.find(({ id }) => id === groupId);
    setGroupContacts(findGroup);

    if (findGroup && contacts) {
      const filteredContacts = contacts.filter(({ id }) =>
        findGroup.contactIds.includes(id)
      );
      setContactsInGroup(filteredContacts);
    } else {
      setContactsInGroup([]);
    }
  }, [groupId, contacts, groups]);

  return (
    <Row className="g-4">
      {groupContacts ? (
        <>
          <Col xxl={12}>
            <Row xxl={3}>
              <Col className="mx-auto">
                <GroupContactsCard groupContacts={groupContacts} />
              </Col>
            </Row>
          </Col>
          <Col>
            <Row xxl={4} className="g-4">
              {contactsInGroup.map((contact) => (
                <Col key={contact.id}>
                  <ContactCard contact={contact} withLink />
                </Col>
              ))}
            </Row>
          </Col>
        </>
      ) : (
        <Empty />
      )}
    </Row>
  );
});
