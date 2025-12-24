import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-our-clients',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './our-clients.component.html',
  styleUrls: ['./our-clients.component.scss']
})
export class OurClientsComponent {

  clients = [
    { name: 'Microsoft', logo: 'assets/clients/Microsoft.png' },
    { name: 'IBM', logo: 'assets/clients/IBM.jpg' },
    { name: 'Infosys', logo: 'assets/clients/infosys.png' },
    { name: 'Capgemini', logo: 'assets/clients/Capgemini.webp' },
    { name: 'Oracle', logo: 'assets/clients/oracle.png' },
    { name: 'SAP', logo: 'assets/clients/sap.png' },

    { name: 'DXC', logo: 'assets/clients/dxc.png' },
    { name: 'Cognizant', logo: 'assets/clients/cognizant.png' },
    { name: 'TCS', logo: 'assets/clients/tcs.png' },
    { name: 'Deloitte', logo: 'assets/clients/deloitte.png' },
    { name: 'L&T Infotech', logo: 'assets/clients/ltinfotech.png' },
    { name: 'Dell', logo: 'assets/clients/dell.png' },

    { name: 'Wipro', logo: 'assets/clients/wipro.jpg' },
    { name: 'Yardi', logo: 'assets/clients/yardi.jpg' },
    { name: 'Bitwise', logo: 'assets/clients/bitwise.jpg' },
    { name: 'Capita', logo: 'assets/clients/capita.png' },
    { name: 'Tech Mahindra', logo: 'assets/clients/techmahindra.png' },
    { name: 'HCL', logo: 'assets/clients/hcl.jpg' }
  ];

}
