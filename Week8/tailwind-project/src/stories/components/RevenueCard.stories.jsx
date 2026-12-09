import { RevenueCard } from "../../components/RevenueCard";

const meta = {
    components: RevenueCard,
};

export default meta;

export const BigAmount = { // big amount varient
    args: {
        orderCount: "123",
        title: "Asd",
        amounnt: "10000000"
    },
};

export const SmallAmount = { // small amount varient
    args: {
        orderCount: "123",
        title: "Asd",
        amounnt: "10"
    },
};