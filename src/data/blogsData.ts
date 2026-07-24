export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: "Oral Care" | "Treatments" | "Prevention" | "Kids Care" | "Guides";
  author: string;
  date: string;
  readTime: string;
  summary: string;
  content: string;
  imageUrl: string;
  tags: string[];
}

export const blogsData: BlogPost[] = [
  {
    id: "blog-1",
    slug: "how-to-maintain-healthy-teeth",
    title: "10 Daily Habits to Maintain Healthy Teeth and Gums for Life",
    category: "Oral Care",
    author: "Dr. Ruchi Jain",
    date: "July 15, 2026",
    readTime: "5 min read",
    summary: "Simple yet effective daily practices to keep your smile bright, prevent plaque buildup, and maintain lifelong dental wellness.",
    imageUrl: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800",
    tags: ["Oral Hygiene", "Teeth Brossing", "Preventive Care", "Healthy Teeth"],
    content: `
Maintaining healthy teeth requires a commitment to daily hygiene habits. Good dental care isn't just about avoiding cavity pain—it directly impacts your digestive health, speech, and overall self-confidence.

### 1. Brush Twice Daily for 2 Minutes
Always use a soft-bristled toothbrush and fluoride toothpaste. Hold your brush at a 45-degree angle toward the gumline and clean in gentle circular motions. Brushing before bedtime is non-negotiable as saliva production drops at night, allowing bacteria to multiply.

### 2. Don't Neglect Your Tongue
Bacterial film builds up on the tongue just as it does on your teeth. Use a tongue scraper or the back of your toothbrush daily to reduce bad breath (halitosis) and eliminate oral toxins.

### 3. Floss Daily
Toothbrush bristles can only clean 60% of tooth surfaces. Interdental floss or water flossers clean the remaining 40% between tight teeth where food particles lodge and start cavities.

### 4. Limit Sugary and Acidic Foods
Sugar converts into acid inside your mouth, eroding tooth enamel. Swap soda, energy drinks, and sticky candies for fiber-rich vegetables, almonds, and water.

### 5. Visit Vinayak Dental Clinic Bi-Annually
Professional scaling every 6 months removes hardened plaque (calculus) that regular brushing cannot touch, preventing gum disease before it begins.
    `
  },
  {
    id: "blog-2",
    slug: "benefits-of-root-canal-treatment",
    title: "Demystifying Root Canal Treatment: Key Benefits and What to Expect",
    category: "Treatments",
    author: "Dr. Ruchi Jain",
    date: "June 28, 2026",
    readTime: "6 min read",
    summary: "Learn why saving your natural tooth through modern single-sitting root canal treatment is far superior to tooth extraction.",
    imageUrl: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
    tags: ["Root Canal", "Endodontics", "Painless RCT", "Tooth Restoration"],
    content: `
Many patients panic when they hear the words "Root Canal." However, thanks to rotary endodontics and local digital anesthesia, Root Canal Treatment (RCT) is now as painless and comfortable as getting a simple filling.

### What is a Root Canal?
When tooth decay penetrates deep into the inner pulp containing blood vessels and nerves, it causes severe pain and infection. RCT involves carefully removing the infected pulp, disinfecting the tooth root canals, and sealing it safely.

### Major Benefits of Root Canal Treatment:
1. **Preserves Your Natural Tooth**: Nothing functions as efficiently as your natural tooth structure.
2. **Immediate Relief from Severe Pain**: The procedure removes the infected nerve causing throbbing toothache.
3. **Prevents Jawbone Deterioration**: Extracting a tooth leads to bone loss, whereas keeping the root maintains jaw density.
4. **Restores Full Chewing Power**: Topped with a Zirconia crown, your tooth can bite into tough foods with ease.

At **Vinayak Dental Clinic**, Dr. Ruchi Jain uses advanced apex locators and painless rotary instrumentation to complete most root canals in a single 45-minute sitting.
    `
  },
  {
    id: "blog-3",
    slug: "importance-of-regular-dental-checkup",
    title: "Why Regular Dental Checkups Save You Time, Pain, and Money",
    category: "Prevention",
    author: "Dr. Ankit Sharma",
    date: "June 12, 2026",
    readTime: "4 min read",
    summary: "Discover how preventative bi-annual dental visits catch silent issues early before they escalate into costly emergency procedures.",
    imageUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
    tags: ["Checkup", "Prevention", "Digital Diagnosis", "Oral Health"],
    content: `
Waiting until you feel severe toothache before visiting a dentist is one of the most common mistakes people make. Most dental issues—including early cavities, bone loss, and gum recession—develop silently without early pain.

### Why Bi-Annual Checkups are Essential:
- **Early Cavity Detection**: A microscopic cavity caught early requires a inexpensive 15-minute filling, saving you from a root canal later.
- **Oral Cancer Screening**: Routine visual exams can detect precancerous lesions early when they are 100% treatable.
- **Gum Disease Prevention**: Professional ultrasonic scaling removes calculus and stops bleeding gums.
- **Cosmetic Maintenance**: Keeps your teeth clean, white, and free from coffee or tobacco stains.

Schedule your ₹299 comprehensive checkup at Vinayak Dental Clinic today!
    `
  },
  {
    id: "blog-4",
    slug: "how-to-prevent-cavities",
    title: "Comprehensive Guide to Preventing Cavities and Tooth Decay",
    category: "Prevention",
    author: "Dr. Ruchi Jain",
    date: "May 20, 2026",
    readTime: "5 min read",
    summary: "Understand the root causes of tooth decay and simple preventive steps to protect your family's enamel.",
    imageUrl: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800",
    tags: ["Cavity Prevention", "Enamel Shield", "Fluoride", "Diet Tips"],
    content: `
Tooth decay occurs when bacteria in dental plaque feed on sugars from your food and produce acid. This acid gradually dissolves the hard mineral protective layer of your tooth (enamel).

### Proven Strategies to Stop Cavities:
1. **Use Fluoride Toothpaste**: Fluoride remineralizes weak spots in enamel before cavities form.
2. **Apply Pit & Fissure Sealants**: Sealants cover deep grooves on back molars where food gets trapped.
3. **Drink Plentiful Water**: Water rinses away food particles and maintains protective saliva levels.
4. **Chew Xylitol Gum**: Xylitol suppresses cavity-causing *Streptococcus mutans* bacteria.
5. **Rinse After Meals**: Always gargle with clean water after eating sweets, citrus, or carbohydrate-rich snacks.
    `
  },
  {
    id: "blog-5",
    slug: "best-toothpaste-guide",
    title: "How to Choose the Best Toothpaste for Your Specific Dental Needs",
    category: "Guides",
    author: "Dr. Neha Verma",
    date: "May 04, 2026",
    readTime: "4 min read",
    summary: "Fluoride vs Non-fluoride, sensitivity formulas, whitening pastes, and herbal options decoded by dental professionals.",
    imageUrl: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800",
    tags: ["Toothpaste Guide", "Sensitive Teeth", "Whitening", "Enamel Care"],
    content: `
With hundreds of toothpaste brands lining store shelves, choosing the right one can feel overwhelming. Here is a quick guide based on clinical recommendations:

### 1. For General Anti-Cavity Protection
Look for toothpastes containing **1000–1450 ppm Fluoride**. Fluoride strengthens enamel and prevents demineralization.

### 2. For Tooth Sensitivity (Hot & Cold Pain)
Choose formulations containing **Potassium Nitrate** or **Stannous Fluoride**. These active agents block microscopic tubules leading to tooth nerves.

### 3. For Whitening
Opt for mild abrasive pastes containing **Silica** or **Hydrogen Peroxide**. Avoid overly harsh charcoal pastes that can permanently wear down enamel.

### 4. For Children Under 6 Years
Use a child-safe toothpaste with low fluoride (around 500 ppm) or a pea-sized amount of mild toothpaste to avoid fluorosis.
    `
  },
  {
    id: "blog-6",
    slug: "kids-dental-care-parents-guide",
    title: "Parents' Guide to Kids' Dental Care: From Milk Teeth to Braces",
    category: "Kids Care",
    author: "Dr. Neha Verma",
    date: "April 18, 2026",
    readTime: "6 min read",
    summary: "Essential advice for parents to ensure strong milk teeth, prevent early childhood caries, and encourage lifelong brushing habits.",
    imageUrl: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800",
    tags: ["Kids Dentistry", "Milk Teeth", "Pediatric Care", "Parents Tips"],
    content: `
Primary (milk) teeth play a vital role in your child's speech development, chewing nutrition, and reserving exact space for permanent adult teeth.

### Key Milestones for Parents:
- **First Dental Visit**: Schedule your baby's first visit by their 1st birthday or when their first tooth emerges.
- **Avoid Bottle Caries**: Never send your toddler to bed with a bottle containing milk, juice, or sweetened liquids.
- **Supervise Brushing Until Age 7**: Children lack the manual dexterity needed for thorough brushing on their own until around age 7.
- **Fluoride Varnish & Sealants**: Protective treatments applied at Vinayak Dental Clinic safeguard young molars from decay.
    `
  }
];
