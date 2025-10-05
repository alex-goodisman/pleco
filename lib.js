async function init() {

    const rootTitle = "Wikipedia:Vital_articles/Level/4"

    const response = await fetch(`https://en.wikipedia.org/w/api.php?action=query&prop=revisions&titles=${rootTitle}&rvprop=content&format=json&rvslots=main&origin=*`);
    const responseObj = await response.json();

    const data = Object.values(responseObj.query.pages).flatMap(page => 
        page.revisions.flatMap(revision => 
            [...revision.slots.main['*'].matchAll(/\[\[(Wikipedia:Vital articles\/Level\/4\/[^\|\]]*)\|?[^\]]*\]\]/g)].map(([_, match]) => match)
        )
    );

    return (await Promise.all(data.map(async list => {
        const listResponse = await fetch(`https://en.wikipedia.org/w/api.php?action=query&prop=revisions&titles=${list}&rvprop=content&format=json&rvslots=main&origin=*`);
        const listObj = await listResponse.json();

        return Object.values(listObj.query.pages).flatMap(page => 
            page.revisions.flatMap(revision => 
                [...revision.slots.main['*'].matchAll(/\[\[([^\|\]]*)\|?[^\]]*\]\]/g)].map(([_, match]) => match).filter(name => !/^(Wikipedia|Special|Category|m)?:/i.test(name))
            )
        );
    }))).flat();
}

async function getCategories(title, categories = [], continuance = null) {
    const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${title}&prop=categories&clshow=!hidden&format=json&origin=*`
    const catResponse = await fetch(continuance == null ? url : `${url}&clcontinue=${continuance}`);
    const catObj = await catResponse.json();

    const cats = Object.values(catObj.query.pages).flatMap(page => 
        Object.values(page.categories).flatMap(category => category.title.replaceAll(/^Category:/g,'')).filter(category => !category.includes(title))
    )

    if (catObj.continue?.clcontinue == null) {
        return [...categories, cats].flat();
    }
    
    return getCategories(title, [...categories, cats], catObj.continue.clcontinue);
}

var module;
if (module != null) {
    module.exports = {
        init,
        getCategories
};
}
