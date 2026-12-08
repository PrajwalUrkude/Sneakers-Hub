import Page1content from "./page1content";

const Section1 = (props) => {
  return (
    <div className="bg-white h-98.5 top-10">
      <Page1content shoes={props.shoes} />
    </div>
  );
};

export default Section1;
