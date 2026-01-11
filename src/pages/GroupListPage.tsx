import React from "react";
import { Col, Row } from "react-bootstrap";
import { GroupContactsCard } from "src/components/GroupContactsCard";
import { observer } from "mobx-react-lite";
import { contactsGroupStore } from "src/stores/ContactsGroupStore";

export const GroupListPage = observer(() => {
  const groupContactsState = contactsGroupStore.contactsGroup;

  return (
    <Row xxl={4}>
      {groupContactsState.map((groupContacts) => (
        <Col key={groupContacts.id}>
          <GroupContactsCard groupContacts={groupContacts} withLink />
        </Col>
      ))}
    </Row>
  );
});
