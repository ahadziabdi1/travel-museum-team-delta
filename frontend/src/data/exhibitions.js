import image1 from "@/assets/images/image1.jpg";
import image2 from "@/assets/images/image2.jpg";
import image3 from "@/assets/images/image3.jpg";
import image4 from "@/assets/images/image4.jpg";
import image5 from "@/assets/images/image5.jpg";
import image6 from "@/assets/images/image6.jpg";

const exhibitions = [
  {
    exhibition_id: 1,
    name: "Exhibition 1",
    start_date: "2025-03-01",
    end_date: "2025-06-01",
    museum_id: 1,
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Fusce sit amet metus at nulla ultricies vestibulum.",
    images: [image1, image2, image3],
  },
  {
    exhibition_id: 2,
    name: "Exhibition 2",
    start_date: "2025-06-15",
    end_date: "2025-09-15",
    museum_id: 2,
    description: "Ve da aspetta deserta purezza porpora. Ci ricomincia emergevano mi inebriarti persuadere riprodurre trascinato.",
    images: [image4, image5, image6],
  }
];

export default exhibitions;
