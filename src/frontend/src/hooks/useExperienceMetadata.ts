import { useEffect } from 'react';

const useExperienceMetadata = (
  experience: 'rose' | 'promise',
  title: string,
  description: string
) => {
  useEffect(() => {
    // Update document title
    document.title = title;

    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    }
  }, [experience, title, description]);
};

export default useExperienceMetadata;
