import logo from './logo.svg';
import './App.css';
import Item from './components/Item';
import ItemDate from './components/ItemDate';
import Card from './components/Card';

function App() {
  const response = [
    {
      itemName: "Nirmal",
      itemDate: "20",
      itemMonth: "June1",
      itemYear: "1992"
    },
    {
      itemName: "Surf-Excel",
      itemDate: "10",
      itemMonth: "June2",
      itemYear: "1992"
    },
    {
      itemName: "Tide",
      itemDate: "20",
      itemMonth: "June3",
      itemYear: "1992"
    }
  ];
  return (
    <div>
      <Card>
        {/* <Item name="Nirma"></Item>
      <ItemDate day="20" month="June" year="2000"></ItemDate> */}
        <Item name={response[0].itemName}>
          This is using props.children
        </Item>
        <ItemDate day={response[0].itemDate} month={response[0].itemMonth} year={response[0].itemYear}></ItemDate>

        <Item name="Surf-Excel"></Item>
        <ItemDate day="10" month="August" year="2010"></ItemDate>

        <Item name="Tide"></Item>
        <ItemDate day="25" month="July" year="2005"></ItemDate>
        <div className="App">
          React_Winter (Day 52)
        </div>
      </Card>
    </div>
  );
}

export default App;
