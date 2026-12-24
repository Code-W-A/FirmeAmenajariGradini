import MyDashboard from "@/components/dashboard/my-dashboard";

export const metadata = {
  title: 'Dashboard',
  description:
    'Dashboard',
}


const index = () => {
  return (
    <>
      <MyDashboard />
    </>
  );
};

export default index;
