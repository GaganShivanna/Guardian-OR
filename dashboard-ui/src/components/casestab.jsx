import CaseRow from "./caserow";

const CasesTab = ({ cases }) => {
  return (
    <div>
      {cases.map((c) => (
        <CaseRow key={c.id} caseData={c} />
      ))}
    </div>
  );
};

export default CasesTab;
