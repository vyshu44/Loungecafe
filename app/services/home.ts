import ServiceCall from "./ServiceCall";
import { website } from "./service-routes.json";

export async function GetAboutApi(){
    const response = await ServiceCall({
        ...website.about,
    });
    return response;
}

export async function GetAdditionalInfoApi(){
  const response = await ServiceCall({
    ...website.additionalInfo,
  });
  return response;
}

export async function GetCategoriesApi(){
  const response = await ServiceCall({
    ...website.categories,
  });
  return response;
}

export async function GetClientsApi(){
  const response = await ServiceCall({
    ...website.clients,
  });
  return response;
}

export async function GetEmailApi(){
  const response = await ServiceCall({
    ...website.email,
  });
  return response;
}

export async function GetFooterApi(){
  const response = await ServiceCall({
    ...website.footer,
  });
  return response;
}

export async function GetGalleryApi(){
  const response = await ServiceCall({
    ...website.gallery,
  });
  return response;
}

export async function GetIconsApi(){
  const response = await ServiceCall({
    ...website.icons,
  });
  return response;
}

export async function GetImagesApi(){
  const response = await ServiceCall({
    ...website.images,
  });
  return response;
}

export async function GetIntroApi(){
  const response = await ServiceCall({
    ...website.intro,
  });return response;
}

export async function GetNavLinksApi(){
  const response = await ServiceCall({
    ...website.navLinks,
  });
  return response;
}

export async function GetProductsApi(){
  const response = await ServiceCall({
    ...website.products,
  });
  return response;
}

export async function GetSiteInfoApi(){
  const response = await ServiceCall({
    ...website.siteInfo,
  });
  return response;
}

export async function GetSocialMediaApi(){
  const response = await ServiceCall({
    ...website.socialMedia,
  });
  return response;
}

export async function GetSubscriptionApi(){
  const response = await ServiceCall({
    ...website.subscription,
  });
  return response;
}
  