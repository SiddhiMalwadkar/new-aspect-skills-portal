import { Routes } from '@angular/router';

import { LayoutComponent } from './Components/layout/layout.component';
import { HomeComponent } from './Components/home/home.component';
import { ServiceComponent } from './Components/service/service.component';
import { EnquireComponent } from './Components/enquire/enquire.component';
import { ContactComponent } from './Components/contact/contact.component';
import { AboutComponent } from './Components/about/about.component';

import { XproComponent } from './Components/xpro/xpro.component';
import { TestproComponent } from './Components/testpro/testpro.component';
import { JavafullstackComponent } from './Components/javafullstack/javafullstack.component';
import { DotnetComponent } from './Components/dotnet/dotnet.component';
import { JavafullstackMasterComponent } from './Components/javafullstack-master/javafullstack-master.component';
import { DotnetMasterComponent } from './Components/dotnet-master/dotnet-master.component';
import { SoftwaretestingComponent } from './Components/softwaretesting/softwaretesting.component';
import { PdacComponent } from './Components/pdac/pdac.component';
import { PythonfullstackComponent } from './Components/pythonfullstack/pythonfullstack.component';
import { UiuxdesignComponent } from './Components/uiuxdesign/uiuxdesign.component';
import { DatascienceComponent } from './Components/datascience/datascience.component';
import { PhpComponent } from './Components/php/php.component';
import { SalesforceComponent } from './Components/salesforce/salesforce.component';
import { CcComponent } from './Components/cc/cc.component';
import { CorejavaComponent } from './Components/corejava/corejava.component';
import { HtmlcssbootstrapComponent } from './Components/htmlcssbootstrap/htmlcssbootstrap.component';
import { AngularreactComponent } from './Components/angularreact/angularreact.component';
import { PowerbiComponent } from './Components/powerbi/powerbi.component';

import { AlliancesComponent } from './Components/alliances/alliances.component';
import { PrivacyPolicyComponent } from './Components/privacy-policy/privacy-policy.component';
import { DisclaimerPolicyComponent } from './Components/disclaimer-policy/disclaimer-policy.component';

import { PlacementsComponent } from './Components/placements/placements.component';
import { PlacementsOverviewComponent } from './Components/placements-overview/placements-overview.component';
import { FecComponent } from './Components/fec/fec.component';
import { OurClientsComponent } from './Components/our-clients/our-clients.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [

      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: HomeComponent },

      { path: 'service', component: ServiceComponent },
      { path: 'about', component: AboutComponent },
      { path: 'enquire', component: EnquireComponent },
      { path: 'contact', component: ContactComponent },

      // COURSES
      { path: 'xpro', component: XproComponent },
      { path: 'testpro', component: TestproComponent },
      { path: 'javafullstack', component: JavafullstackComponent },
      { path: 'dotnet', component: DotnetComponent },
      { path: 'masterjavafullstack', component: JavafullstackMasterComponent },
      { path: 'masterdotnetfullstack', component: DotnetMasterComponent },
      { path: 'softwaretesting', component: SoftwaretestingComponent },
      { path: 'pdac', component: PdacComponent },
      { path: 'pythonfullstack', component: PythonfullstackComponent },
      { path: 'uiuxdesign', component: UiuxdesignComponent },
      { path: 'datascience', component: DatascienceComponent },
      { path: 'php', component: PhpComponent },
      { path: 'salesforce', component: SalesforceComponent },
      { path: 'cc', component: CcComponent },
      { path: 'corejava', component: CorejavaComponent },
      { path: 'htmlcssbootstrap', component: HtmlcssbootstrapComponent },
      { path: 'angularreact', component: AngularreactComponent },
      { path: 'powerbi', component: PowerbiComponent },

      { path: 'alliances', component: AlliancesComponent },
      { path: 'privacy-policy', component: PrivacyPolicyComponent },
      { path: 'disclaimer-policy', component: DisclaimerPolicyComponent },

      // ✅ PLACEMENTS (CORRECT WAY)
      {
        path: 'placements',
        component: PlacementsComponent,
        children: [
          { path: '', redirectTo: 'overview', pathMatch: 'full' },
          { path: 'overview', component: PlacementsOverviewComponent },
          { path: 'fec', component: FecComponent },
          { path: 'our-clients', component: OurClientsComponent }
        ]
      }

    ]
  }
];
