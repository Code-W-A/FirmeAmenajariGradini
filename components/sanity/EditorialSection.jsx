import PortableContent from "./PortableContent";

// Text and questions written in Sanity, under the companies of a local or
// county page.
const EditorialSection = ({ content, faq, children }) => {
  const questions = (faq || []).filter(
    ({ question, answer }) => question && answer
  );
  if (!children && !content?.length && !questions.length) return null;

  return (
    <section className="editorial bgc-f7">
      <div className="container">
        <div className="row">
          <div className="col-lg-10 offset-lg-1 long-text">
            {children}
            <PortableContent value={content} />
            {questions.length > 0 && <h2>Întrebări frecvente</h2>}
            {questions.map(({ _key, question, answer }) => (
              <div key={_key || question}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EditorialSection;
