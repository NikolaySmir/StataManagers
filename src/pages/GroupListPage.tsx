import React, { memo } from "react";
import { useSelector } from "react-redux";
import { Col, Row } from "react-bootstrap";
import { GroupContactsCard } from "src/components/GroupContactsCard";
import { RootState } from "src/redux/store";

// export const GroupListPage: React.FC = () => {
export const GroupListPage = memo(() => {
  const groupContactsState = useSelector(
    (state: RootState) => state.groupContactsState.groupContacts
  );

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
