
import Body from "./Body";
import Footer from "./Footer";
import Header from "./Header";
import OfferScroll from "./OfferScroll";

export default function Homepage()
{
    return(<div>
        <div>
            <Header/>
        </div>

        <div style={{margin:50}}>
            <OfferScroll status="top"/>
        </div>

        <div>
            <Body/>
        </div>

        <div>
            <Footer/>
        </div>

    </div>)
}